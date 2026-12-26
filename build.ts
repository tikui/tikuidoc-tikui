import fs from 'fs';
import path from 'path';

const DIST_LIB = path.resolve(__dirname, 'src', 'documentation', 'lib');
const FONT = '@fontsource/montserrat';
const MODULE_FONT = path.dirname(require.resolve(`${FONT}/package.json`));
const DIST_LIB_FONT = path.resolve(DIST_LIB, FONT);

const PRISM = 'prismjs';
const MODULE_PRISM = path.dirname(require.resolve(`${PRISM}/package.json`));
const DIST_LIB_PRISM = path.resolve(DIST_LIB, PRISM);

const PRISM_GRAMMARS = ['scss', 'typescript', 'jsx', 'tsx', 'pug', 'json', 'bash'];

const fontCopy = (file: string) =>
  fs.cpSync(path.resolve(MODULE_FONT, file), path.resolve(DIST_LIB_FONT, file), {
    recursive: true,
  });
const fontCopyFiles = (...files: string[]) => files.forEach(fontCopy);

const prismRead = (file: string) => fs.readFileSync(path.resolve(MODULE_PRISM, file), 'utf8');
const prismCopy = (from: string, to: string) =>
  fs.cpSync(path.resolve(MODULE_PRISM, from), path.resolve(DIST_LIB_PRISM, to));
const prismBundle = () =>
  ['prism.js', ...PRISM_GRAMMARS.map((grammar) => `components/prism-${grammar}.min.js`)]
    .map(prismRead)
    .join('\n');

console.log(`Reset dist lib folder at ${DIST_LIB}`);

fs.rmSync(DIST_LIB, { recursive: true, force: true });
fs.mkdirSync(DIST_LIB, { recursive: true });

console.log(`Move font files from ${MODULE_FONT} to ${DIST_LIB_FONT}`);

fontCopyFiles('files', 'index.css', '700.css');

console.log(`Bundle Prism from ${MODULE_PRISM} to ${DIST_LIB_PRISM}`);

fs.mkdirSync(DIST_LIB_PRISM, { recursive: true });
fs.writeFileSync(path.resolve(DIST_LIB_PRISM, 'prism.js'), prismBundle());
prismCopy('themes/prism-okaidia.css', 'prism-okaidia.css');
prismCopy('LICENSE', 'LICENSE');

console.log('Done');
