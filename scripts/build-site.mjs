#!/usr/bin/env node
// Builds the downloads page (_site/) from projects.json and each project's latest GitHub Release.
// Usage: GITHUB_TOKEN=$(gh auth token) node scripts/build-site.mjs [path/to/projects.json] [output folder]
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[3] ?? join(root, '_site');
const api = process.env.GITHUB_API_URL || 'https://api.github.com';
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

const DEFAULT_ASSETS = {
  windows: '\\.(exe|msi)$',
  macos: '\\.dmg$',
  android: '\\.apk$',
};
const PLATFORM_LABELS = { web: 'Web', windows: 'Windows', macos: 'macOS', android: 'Android', linux: 'Linux', docker: 'Docker', chrome: 'Chrome' };

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// The SHA-256 GitHub worked out for a release file, for the list under the buttons.
const checksum = (asset) => {
  const sha256 = /^sha256:([0-9a-f]{64})$/.exec(asset.digest ?? '')?.[1];
  return sha256 ? { file: asset.name, sha256 } : null;
};

async function releases(repo, which) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'personal-apps-site' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${api}/repos/${repo}/releases${which}`, { headers });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${repo}: ${await res.text()}`);
  return res.json();
}

const latestRelease = (repo) => releases(repo, '/latest');

const assetPattern = (project, platform) => new RegExp(project.assets?.[platform] ?? DEFAULT_ASSETS[platform], 'i');
const platformAssets = (project, platform, release) =>
  release.assets.filter((a) => assetPattern(project, platform).test(a.name) && !/blockmap|\.sig$/i.test(a.name));

// A platform's files can follow later (Nexus: GitHub has no free Mac, #7473). Until then the page keeps
// that platform's download from the release before, with its version next to it.
async function loadEarlier(project, release) {
  const missing = project.downloads || !release
    ? []
    : (project.platforms ?? []).filter((p) => p !== 'web' && platformAssets(project, p, release).length === 0);
  if (!missing.length) return {};
  const all = (await releases(project.repo, '?per_page=30')) ?? [];
  return Object.fromEntries(missing.map((p) => [
    p,
    all.find((r) => !r.draft && !r.prerelease && platformAssets(project, p, r).length > 0),
  ]));
}

// Something that ships next to the app with its own tags (AniTrack's Chrome extension):
// `extras`: [{ platform, label, tag: <start of the tag>, asset: <regex> }]. Newest release first.
async function loadExtras(project) {
  if (!project.extras?.length) return [];
  const all = (await releases(project.repo, '?per_page=100')) ?? [];
  return project.extras.flatMap((extra) => {
    const release = all.find((r) => !r.draft && !r.prerelease && r.tag_name.startsWith(extra.tag));
    const asset = release?.assets.find((a) => new RegExp(extra.asset, 'i').test(a.name));
    if (!asset) return [];
    return [{
      platform: extra.platform,
      label: extra.label,
      href: asset.browser_download_url,
      meta: `${release.tag_name.slice(extra.tag.length)} · ${formatSize(asset.size)}`,
      notes: release.html_url,
      checksum: checksum(asset),
    }];
  });
}

function archLabel(name) {
  if (/arm64|aarch64/i.test(name)) return 'Apple Silicon';
  if (/x64|x86_64|amd64|intel/i.test(name)) return 'Intel';
  if (/universal/i.test(name)) return 'Universal';
  return null;
}

function formatSize(bytes) {
  return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;
}

// A project whose releases carry several kinds of download (Arkeep: a server and an
// agent per OS, plus Docker images) lists them explicitly in `downloads`:
// { platform, label, asset: <regex for one release asset> } or { platform, label, href }.
// Both kinds show only once there is a release.
function listedDownloads(project, release) {
  if (!release) return [];
  const links = [];
  for (const d of project.downloads) {
    if (d.href) {
      links.push({ platform: d.platform, label: d.label, href: d.href });
      continue;
    }
    const asset = release.assets.find((a) => new RegExp(d.asset, 'i').test(a.name));
    if (asset) links.push({ platform: d.platform, label: d.label, href: asset.browser_download_url, meta: formatSize(asset.size), checksum: checksum(asset) });
  }
  return links;
}

function downloadsFor(project, release, earlier) {
  if (project.downloads) return listedDownloads(project, release);
  const links = [];
  for (const platform of project.platforms ?? []) {
    if (platform === 'web') {
      if (project.webUrl) links.push({ platform, label: 'Open web app', href: project.webUrl, primary: true });
      continue;
    }
    if (!release) continue;
    const older = earlier[platform];
    const matches = platformAssets(project, platform, older ?? release);
    for (const asset of matches) {
      const arch = matches.length > 1 ? archLabel(asset.name) : null;
      links.push({
        platform,
        label: `${PLATFORM_LABELS[platform]}${arch ? ` (${arch})` : ''}`,
        href: asset.browser_download_url,
        meta: `${older ? `${older.tag_name} · ` : ''}${formatSize(asset.size)}`,
        checksum: checksum(asset),
      });
    }
  }
  return links;
}

function renderChecksums(links) {
  const sums = links.map((l) => l.checksum).filter(Boolean);
  if (!sums.length) return '';
  return `
      <details class="sums">
        <summary>SHA-256 ${sums.length === 1 ? 'checksum' : 'checksums'}</summary>
        ${sums.map((s) => `<p>${esc(s.file)}<br><code>${s.sha256}</code></p>`).join('')}
      </details>`;
}

// Forge-hosted web apps deploy every merge to main, so they have no version to show.
const isLive = (project) => project.hosting === 'forge';

function renderProject(project, release, extras, earlier) {
  const links = [...downloadsFor(project, release, earlier), ...extras];
  const version = isLive(project)
    ? '<span class="version live">Live</span>'
    : project.private
    ? '<span class="version muted">Web app</span>'
    : release
    ? `<span class="version">${esc(release.tag_name)}</span> · <time datetime="${esc(release.published_at)}">${new Date(release.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time>`
    : '<span class="version muted">No release yet</span>';
  const buttons = links.length
    ? links
        .map(
          (l) =>
            `<a class="btn${l.primary ? ' primary' : ''}" href="${esc(l.href)}"${l.primary ? ' target="_blank" rel="noopener"' : ''}><span class="plat plat-${l.platform}"></span>${esc(l.label)}${l.meta ? `<small>${esc(l.meta)}</small>` : ''}</a>`,
        )
        .join('')
    : '<p class="muted">Downloads will appear here after the first release.</p>';
  return `
    <article class="app" id="${esc(project.slug)}">
      <header>
        <h2>${esc(project.name)}</h2>
        <p class="meta">${version}</p>
      </header>
      <p class="desc">${esc(project.description)}</p>
      <div class="downloads">${buttons}</div>${renderChecksums(links)}
      <p class="links">
        ${project.private ? '' : `<a href="https://github.com/${esc(project.repo)}">Source</a>`}
        ${release && !project.private ? `· <a href="${esc(release.html_url)}">Release notes</a>` : ''}
        ${extras.map((e) => `· <a href="${esc(e.notes)}">How to install the ${esc(e.label)}</a>`).join('')}
      </p>
    </article>`;
}

const registryPath = process.argv[2] ?? join(root, 'projects.json');
const registry = JSON.parse(await readFile(registryPath, 'utf8'));
const projects = registry.projects.filter((p) => p.status !== 'hidden' && p.status !== 'retired');
const sections = [];
for (const project of projects) {
  // A private repo's releases aren't visible to the Pages workflow's token, and
  // its source and release links would 404 for visitors. Live apps' old tags are stale.
  const release = project.private || isLive(project) ? null : await latestRelease(project.repo);
  sections.push(renderProject(project, release, await loadExtras(project), await loadEarlier(project, release)));
}

// Everything is inlined so the page is a single self-contained index.html.
const template = await readFile(join(root, 'site', 'index.template.html'), 'utf8');
const styles = await readFile(join(root, 'site', 'styles.css'), 'utf8');
const favicon = await readFile(join(root, 'site', 'favicon.svg'), 'utf8');
const html = template
  .replace('{{STYLES}}', () => styles)
  .replace('{{FAVICON}}', () => `data:image/svg+xml,${encodeURIComponent(favicon.trim())}`)
  .replace('{{APPS}}', () => sections.join('\n') ||'<p class="empty">No apps published yet.</p>')
  .replace('{{BUILT_AT}}', new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC');

await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, 'index.html'), html);
await writeFile(join(outDir, '.nojekyll'), '');
console.log(`Built ${projects.length} app(s) into ${outDir}`);
