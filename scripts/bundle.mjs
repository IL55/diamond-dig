import { copyFile, readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, dist), 'utf8');

async function replaceAsync(text, pattern, replace) {
  const replacements = await Promise.all([...text.matchAll(pattern)].map(replace));
  return text.replace(pattern, () => replacements.shift());
}

let html = await read('index.html');
html = await replaceAsync(html, /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, async ([, path]) => {
  return `<style>${await read(path)}</style>`;
});
html = await replaceAsync(html, /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, async ([, path]) => {
  // A closing tag inside the code would end the script early.
  return `<script type="module">${(await read(path)).replaceAll('</script', '<\\/script')}</script>`;
});
if (/(src|href)="\.?\/?assets\//.test(html)) throw new Error('The single file still refers to other files');

await writeFile(new URL('boulder-dash.html', dist), html);
await copyFile(new URL('../tools/connection-test.html', import.meta.url), new URL('connection-test.html', dist));
