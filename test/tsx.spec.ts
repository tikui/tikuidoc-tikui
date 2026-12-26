import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const THEME = path.resolve(__dirname, '..');
const PROJECT = path.resolve(__dirname, '.tsx-project');

const PAGES: Record<string, string> = {
  'layout.pug': [
    'extends /documentation/layout',
    'block title',
    '  title Colors',
    'block body',
    '  p Content',
  ].join('\n'),
  'layout-tsx.page.tsx':
    'import { Layout } from \'../../../tsx\'; export default () => <Layout title="Colors"><p>Content</p></Layout>;',
  'atomic.pug': [
    'extends /documentation/layout-atomic',
    'include /documentation/mixin',
    'block header',
    "  +tikui-navbar('[[TIKUI_BASEPATH]]index.html', 'Brand')",
    "    +tikui-navbar-item('[[TIKUI_BASEPATH]]atom', 'Atoms', true)",
    "    +tikui-navbar-item('[[TIKUI_BASEPATH]]molecule', 'Molecules')",
    '    +tikui-navbar-item',
    'block content',
    ...['atom', 'molecule', 'organism', 'template'].map(
      (quote) => `  include /documentation/atomic-design/quote/${quote}`,
    ),
  ].join('\n'),
  'atomic-tsx.page.tsx': `
    import { AtomQuote, LayoutAtomic, MoleculeQuote, Navbar, NavbarItem, OrganismQuote, TemplateQuote } from '../../../tsx';

    const Header = () => (
      <Navbar url="[[TIKUI_BASEPATH]]index.html" title="Brand">
        <NavbarItem url="[[TIKUI_BASEPATH]]atom" name="Atoms" selected />
        <NavbarItem url="[[TIKUI_BASEPATH]]molecule" name="Molecules" />
        <NavbarItem />
      </Navbar>
    );

    export default () => (
      <LayoutAtomic header={<Header />}>
        <AtomQuote /><MoleculeQuote /><OrganismQuote /><TemplateQuote />
      </LayoutAtomic>
    );`,
};

const sortAttributes = (attributes: string) =>
  (attributes.match(/[^\s=]+(="[^"]*")?/g) ?? [])
    .map((attribute) => attribute.replace(/^(data-navigable)="[^"]*"$/, '$1'))
    .sort()
    .map((attribute) => ` ${attribute}`)
    .join('');

const normalize = (html: string) =>
  html
    .replace(/^<!doctype html>/i, '')
    .replace(
      /<([\w-]+)((?:\s+[^\s=<>/]+(?:="[^"]*")?)*)\s*\/?>/g,
      (_, tag, attributes) => `<${tag}${sortAttributes(attributes)}>`,
    );

const built = (page: string) =>
  normalize(fs.readFileSync(path.resolve(PROJECT, 'dist', page), 'utf-8'));

const removeProject = () => fs.rmSync(PROJECT, { recursive: true, force: true });

describe('TSX', () => {
  beforeAll(() => {
    removeProject();
    fs.mkdirSync(path.resolve(PROJECT, 'pages'), { recursive: true });
    fs.symlinkSync(path.resolve(THEME, 'src'), path.resolve(PROJECT, 'src'));
    fs.symlinkSync(path.resolve(THEME, 'part'), path.resolve(PROJECT, 'part'));
    fs.writeFileSync(path.resolve(PROJECT, 'tikuiconfig.json'), JSON.stringify({ src: 'pages' }));
    Object.entries(PAGES).forEach(([name, content]) =>
      fs.writeFileSync(path.resolve(PROJECT, 'pages', name), content),
    );

    execFileSync(
      process.execPath,
      [path.resolve(THEME, 'node_modules', '@tikui', 'core', 'dist', 'pages-build.js')],
      { env: { ...process.env, TIKUI_PATH: PROJECT } },
    );
  }, 30000);

  afterAll(removeProject);

  it('Should have the same layout as Pug', () => {
    expect(built('layout-tsx.html')).toContain('<title>Colors</title>');
    expect(built('layout-tsx.html')).toBe(built('layout.html'));
  });

  it('Should have the same atomic layout, navbar and quotes as Pug', () => {
    expect(built('atomic-tsx.html')).toContain('-selected');
    expect(built('atomic-tsx.html')).toBe(built('atomic.html'));
  });
});
