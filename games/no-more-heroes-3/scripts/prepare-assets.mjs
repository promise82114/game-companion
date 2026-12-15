import fs from 'node:fs/promises';
export async function prepareAssets(){await fs.copyFile(new URL('../../../shared/roadmap-store.js',import.meta.url),new URL('../dist/store.js',import.meta.url));}
