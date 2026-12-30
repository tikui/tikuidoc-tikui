import path from 'path';
import type { VNode } from 'preact';
import { render } from 'preact-render-to-string';
import pug from 'pug';
import { describe, expect, it } from 'vitest';
import {
  AtomQuote,
  Layout,
  LayoutAtomic,
  MoleculeQuote,
  Navbar,
  NavbarItem,
  OrganismQuote,
  TemplateQuote,
} from '../tsx';

const SRC = path.resolve(__dirname, '..', 'src');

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

const fromPug = (...lines: string[]) =>
  normalize(
    pug.render(lines.join('\n'), {
      basedir: SRC,
      filename: path.resolve(SRC, 'page.pug'),
      filters: { reload: () => '' },
    }),
  );

const fromTsx = (page: VNode) => normalize(render(page));

describe('TSX', () => {
  it('Should have the same layout as Pug', () => {
    const html = fromTsx(
      <Layout title="Colors">
        <p>Content</p>
      </Layout>,
    );

    expect(html).toContain('<title>Colors</title>');
    expect(html).toBe(
      fromPug(
        'extends /documentation/layout',
        'block title',
        '  title Colors',
        'block body',
        '  p Content',
      ),
    );
  });

  it('Should have the same atomic layout, navbar and quotes as Pug', () => {
    const header = (
      <Navbar url="[[TIKUI_BASEPATH]]index.html" title="Brand">
        <NavbarItem url="[[TIKUI_BASEPATH]]atom" name="Atoms" selected />
        <NavbarItem url="[[TIKUI_BASEPATH]]molecule" name="Molecules" />
        <NavbarItem />
      </Navbar>
    );
    const html = fromTsx(
      <LayoutAtomic header={header}>
        <AtomQuote />
        <MoleculeQuote />
        <OrganismQuote />
        <TemplateQuote />
      </LayoutAtomic>,
    );

    expect(html).toContain('-selected');
    expect(html).toBe(
      fromPug(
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
      ),
    );
  });

  it('Should have the same default navbar as Pug', () => {
    const html = fromTsx(<Navbar />);

    expect(html).toContain('href="[[TIKUI_BASEPATH]]index.html"');
    expect(html).toBe(fromPug('include /documentation/mixin', '+tikui-navbar'));
  });
});
