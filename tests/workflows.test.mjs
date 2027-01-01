import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const folder = new URL('../.github/workflows/', import.meta.url);
const read = (name) => readFile(new URL(name, folder), 'utf8');

test('every action is pinned to a commit, with its version next to it', async () => {
  for (const name of await readdir(folder)) {
    const uses = (await read(name)).match(/uses:.*/g) ?? [];
    assert.ok(uses.length > 0, name);
    for (const line of uses) assert.match(line, /^uses: [\w./-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+\r?$/, `${name}: ${line}`);
  }
});

test('only the deploy job may publish', async () => {
  const [before, deploy] = (await read('pages.yml')).split(/^  deploy:/m);
  assert.doesNotMatch(before, /: write/);
  assert.match(deploy, /pages: write/);
  assert.match(deploy, /id-token: write/);
  assert.doesNotMatch(await read('ci.yml'), /: write/);
});

test('no checkout keeps its token', async () => {
  for (const name of await readdir(folder)) {
    const text = await read(name);
    assert.equal(text.split('actions/checkout@').length, text.split('persist-credentials: false').length, name);
  }
});
