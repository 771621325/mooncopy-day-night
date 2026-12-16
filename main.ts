// MOONCOPY entrypoint: stage the static game and its four cover
// screenshots into the output directory, then build the make.fun
// dossier that describes them. Run with `node main.ts`; set
// MAKEFUN_OUTPUT_DIR to choose where the staged files land.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stage(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'),
    { recursive: true });
}

function main(): void {
  console.log('Packing Mooncopy: 24 scenes, 240 differences, ' +
    'day versus night spot-the-difference.');
  stage();
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('Wrote dossier.json (' + dossier.length + ' bytes) to ' +
    outputDir);
}

try {
  main();
} catch (error) {
  if (error instanceof DossierError) {
    console.error('Dossier error: ' + error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
