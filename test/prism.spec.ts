import fs from 'fs';
import path from 'path';
import vm from 'vm';
import pug from 'pug';
import { describe, expect, it } from 'vitest';

const DOCUMENTATION_DIR = path.resolve(__dirname, '..', 'src', 'documentation');
const PRISM_DIR = path.resolve(DOCUMENTATION_DIR, 'lib', 'prismjs');

const loadPrism = () => {
  const context = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.resolve(PRISM_DIR, 'prism.js'), 'utf8'), context);
  return context.Prism;
};

describe('Prism', () => {
  it.each([
    { language: 'markup', code: '<p>Hi</p>', token: 'token tag' },
    { language: 'html', code: '<p>Hi</p>', token: 'token tag' },
    { language: 'css', code: 'p { color: red; }', token: 'token property' },
    { language: 'scss', code: '$size: 1px;', token: 'token property' },
    { language: 'javascript', code: 'const a = 1;', token: 'token keyword' },
    { language: 'js', code: 'const a = 1;', token: 'token keyword' },
    { language: 'typescript', code: 'type A = string;', token: 'token builtin' },
    { language: 'ts', code: 'type A = string;', token: 'token builtin' },
    { language: 'jsx', code: 'const a = <Hi name={b} />;', token: 'token tag' },
    { language: 'tsx', code: 'const a: string = <Hi name={b} />;', token: 'token tag' },
    { language: 'pug', code: 'p.hi Hi', token: 'token tag' },
    { language: 'json', code: '{ "a": 1 }', token: 'token property' },
    { language: 'bash', code: 'echo "Hi"', token: 'token builtin' },
    { language: 'sh', code: 'echo "Hi"', token: 'token builtin' },
    { language: 'shell', code: 'echo "Hi"', token: 'token builtin' },
  ])('Should highlight $language', ({ language, code, token }) => {
    const prism = loadPrism();

    expect(prism.highlight(code, prism.languages[language], language)).toContain(token);
  });

  it('Should load Prism from the documentation in the layout', () => {
    const layout = pug.renderFile(path.resolve(DOCUMENTATION_DIR, 'layout.pug'), {
      filters: { reload: () => '' },
    });
    const prismFiles = [...layout.matchAll(/(?:href|src)="([^"]*prism[^"]*)"/g)].map(([, file]) =>
      file.replace('[[TIKUI_BASEPATH]]', ''),
    );

    expect(prismFiles).toEqual([
      'documentation/lib/prismjs/prism-okaidia.css',
      'documentation/lib/prismjs/prism.js',
    ]);
    prismFiles.forEach((file) =>
      expect(fs.existsSync(path.resolve(DOCUMENTATION_DIR, '..', file))).toBeTruthy(),
    );
  });
});
