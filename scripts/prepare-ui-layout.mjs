import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const root = new URL('../', import.meta.url);
export async function prepareUiLayout({check = false} = {}) {
  const scopedModules = ['edf-wb', 'edf-wb2', 'thank-goodness-youre-here', 'titanfall-2', 'no-more-heroes-3'];
  if (check) {
    for (const slug of await fs.readdir(new URL('games/', root))) {
      const html = await fs.readFile(new URL(`games/${slug}/dist/index.html`, root), 'utf8');
      const config = JSON.parse(await fs.readFile(new URL(`games/${slug}/module.json`, root), 'utf8'));
      const prefix = scopedModules.includes(slug) ? './' : '../../shared/';
      assert.ok(html.includes(`href="${prefix}ui-layout.css"`), `${slug} common stylesheet`);
      assert.ok(html.includes(`src="${prefix}ui-layout.js"`), `${slug} common presentation script`);
      assert.ok(html.includes(`data-game="${slug}"`), `${slug} presentation identity`);
      assert.ok(html.includes(`data-cloud="${config.cloudWritesEnabled === true}"`), `${slug} cloud presentation capability`);
    }
  }
  for (const slug of scopedModules) {
    for (const file of ['ui-layout.css', 'ui-layout.js']) {
      const source = await fs.readFile(new URL('shared/' + file, root), 'utf8');
      const target = new URL(`games/${slug}/dist/${file}`, root);
      if (check) assert.equal(await fs.readFile(target, 'utf8'), source, `${slug}/${file} must match shared source`);
      else await fs.writeFile(target, source);
    }
  }
  return {scopedModules, files: scopedModules.length * 2};
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(await prepareUiLayout({check: process.argv.includes('--check')})));
}
