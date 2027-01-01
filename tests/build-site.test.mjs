import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const sum = (letter) => letter.repeat(64);
const asset = (name, digest) => ({ name, digest, size: 2097152, browser_download_url: `https://example.com/${name}` });
const release = (tag_name, assets) => ({
  tag_name, assets, draft: false, prerelease: false, published_at: '2026-12-01T00:00:00Z', html_url: 'https://example.com/notes',
});

// Made-up answers of GitHub's API.
const answers = {
  '/repos/o/desktop/releases/latest': release('v2.0.0', [
    asset('App-Setup.exe', `sha256:${sum('a')}`),
    asset('App-Setup.exe.sig', `sha256:${sum('b')}`),
  ]),
  '/repos/o/desktop/releases?per_page=30': [release('v1.0.0', [asset('App.dmg', `sha256:${sum('c')}`)])],
  '/repos/o/old/releases/latest': release('v1.0.0', [asset('Old.exe', null)]),
  '/repos/o/odd/releases/latest': release('v1.0.0', [asset('Odd.exe', '<b>sha256</b>')]),
  '/repos/o/site/releases?per_page=100': [release('ext-v1', [asset('ext.zip', `sha256:${sum('d')}`)])],
};
const project = (slug, more) => ({ name: slug, slug, repo: `o/${slug}`, description: '', platforms: ['windows'], ...more });
const projects = [
  project('desktop', { platforms: ['windows', 'macos'] }),
  project('old'),
  project('odd'),
  project('site', {
    platforms: ['web'], webUrl: 'https://example.com', hosting: 'forge',
    extras: [{ platform: 'chrome', label: 'Extension', tag: 'ext-', asset: 'zip$' }],
  }),
];

let server;
let folder;
let html;
const app = (slug) => html.split(`id="${slug}"`)[1].split('</article>')[0];

before(async () => {
  server = createServer((request, response) => {
    const answer = answers[request.url];
    response.writeHead(answer ? 200 : 404).end(JSON.stringify(answer ?? {}));
  });
  await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
  folder = await mkdtemp(join(tmpdir(), 'downloads-page-'));
  await writeFile(join(folder, 'projects.json'), JSON.stringify({ projects }));
  await promisify(execFile)(
    process.execPath,
    [fileURLToPath(new URL('../scripts/build-site.mjs', import.meta.url)), join(folder, 'projects.json'), folder],
    { env: { ...process.env, GITHUB_TOKEN: '', GH_TOKEN: '', GITHUB_API_URL: `http://127.0.0.1:${server.address().port}` } },
  );
  html = await readFile(join(folder, 'index.html'), 'utf8');
});

after(async () => {
  server?.close();
  if (folder) await rm(folder, { recursive: true });
});

test('every download has its checksum, also one from an earlier release', () => {
  assert.match(app('desktop'), new RegExp(`App-Setup.exe<br><code>${sum('a')}</code>`));
  assert.match(app('desktop'), new RegExp(`App.dmg<br><code>${sum('c')}</code>`));
  assert.doesNotMatch(app('desktop'), new RegExp(sum('b')));
});

test('an extra download has one too', () => assert.match(app('site'), new RegExp(`ext.zip<br><code>${sum('d')}</code>`)));

test('a file without a usable checksum still has its button', () => {
  for (const [slug, file] of [['old', 'Old.exe'], ['odd', 'Odd.exe']]) {
    assert.match(app(slug), new RegExp(`href="https://example.com/${file}"`));
    assert.doesNotMatch(app(slug), /class="sums"|<b>/);
  }
});

test('the install help says to check the file before the steps that skip a warning', () => {
  const at = (text) => {
    assert.ok(html.includes(text), text);
    return html.indexOf(text);
  };
  for (const step of ['Run anyway', 'xattr -dr', 'Install anyway']) assert.ok(at('Check the file:') < at(step));
  assert.ok(at('download it again and compare') < at('xattr -dr'));
  at('<em>Install unknown apps</em> off again');
});
