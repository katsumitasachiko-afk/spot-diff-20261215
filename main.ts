import { buildDossier } from './vendor/makefun-game.ts';
import { chmodSync, copyFileSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { isAbsolute, join, parse, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputRoot = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function pathIsInside(parent, child) {
  const childPath = relative(parent, child);
  return childPath === '' || (childPath !== '..' && !childPath.startsWith(`..${sep}`) && !isAbsolute(childPath));
}

if (pathIsInside(repoRoot, outputRoot)) {
  throw new Error(`MAKEFUN_OUTPUT_DIR must be outside the repository: ${outputRoot}`);
}
if (outputRoot === parse(outputRoot).root) {
  throw new Error(`Refusing to use a filesystem root as the output directory: ${outputRoot}`);
}

function copyPlainTree(source, destination) {
  mkdirSync(destination, { recursive: true, mode: 0o755 });
  chmodSync(destination, 0o755);
  const entries = readdirSync(source, { withFileTypes: true })
    .sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0);

  for (const entry of entries) {
    const sourcePath = join(source, entry.name);
    const destinationPath = join(destination, entry.name);
    const stat = lstatSync(sourcePath);
    if (stat.isSymbolicLink()) {
      throw new Error(`Refusing to copy a symbolic link: ${sourcePath}`);
    }
    if (stat.isDirectory()) {
      copyPlainTree(sourcePath, destinationPath);
      continue;
    }
    if (!stat.isFile()) {
      throw new Error(`Refusing to copy a special file: ${sourcePath}`);
    }
    copyFileSync(sourcePath, destinationPath);
    chmodSync(destinationPath, 0o644);
  }
}

function clearOutputContents(root) {
  mkdirSync(root, { recursive: true });
  for (const entry of readdirSync(root)) {
    rmSync(join(root, entry), { recursive: true, force: true });
  }
}

clearOutputContents(outputRoot);

copyPlainTree(join(repoRoot, 'game'), join(outputRoot, 'game'));
copyPlainTree(join(repoRoot, 'screenshots'), join(outputRoot, 'screenshots'));

const dossier = buildDossier(outputRoot, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
});
writeFileSync(join(outputRoot, 'dossier.json'), dossier, { mode: 0o644 });
chmodSync(join(outputRoot, 'dossier.json'), 0o644);

console.log(`Wrote game/, screenshots/, and dossier.json to ${outputRoot}`);
