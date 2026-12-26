# Tikui documentation

This is the official Tikui documentation module.

## Create a documentation module

If you want to create your own module, please name it `tikuidoc-$MODULE_NAME` where `MODULE_NAME` is the name of your module.

Then you can clone this module as a reference and change files you want (don't forget to change `package.json` to make your style and then you should publish it on the official node package registry using `npm publish`.

## Consume a tikui module

To use a module, you should install it on your Tikui project using the latest version from `@tikui/tikui-core` (or by generating it using `@tikui/cli`) and then you have to edit the `tikuiconfig.json` to set the documentation name like your `$MODULE_NAME`.

Here is an example for a module named `tikuidoc-tikui`:

```json
{
  "documentation": "tikui"
}
```

Then you can do exactly what you do with a standard Tikui project.

## Highlight code in your pages

[Prism](https://prismjs.com/) is available for your own pages, with the `markup` (HTML), `css`, `scss`, `javascript`, `typescript`, `jsx`, `tsx`, `pug`, `json` and `bash` grammars:

```pug
link(rel='stylesheet', href='[[TIKUI_BASEPATH]]documentation/lib/prismjs/prism-okaidia.css')
script(src='[[TIKUI_BASEPATH]]documentation/lib/prismjs/prism.js')
```

For another grammar or style, use `expose` in your `tikuiconfig.json`.

## Use the layouts in TSX

With `@tikui/core` 9.2.0 or later, the layouts and the navigation bar are also available for [TSX pages](https://github.com/tikui/tikui-core#tsx-pages):

```tsx
import { ComponentDoc } from '@tikui/core/tsx';
import { LayoutAtomic, Navbar, NavbarItem } from 'tikuidoc-tikui/tsx';

const Header = () => (
  <Navbar url="[[TIKUI_BASEPATH]]index.html" title="Tikui">
    <NavbarItem url="[[TIKUI_BASEPATH]]atom" name="Atoms" selected />
  </Navbar>
);

export default () => (
  <LayoutAtomic title="Atoms" header={<Header />}>
    <ComponentDoc src="atom/button/button.md" />
  </LayoutAtomic>
);
```

| TSX                                                            | Pug                                  |
| -------------------------------------------------------------- | ------------------------------------ |
| `Layout`                                                       | `/documentation/layout`              |
| `LayoutAtomic`                                                 | `/documentation/layout-atomic`       |
| `Navbar`, `NavbarItem`                                         | `/documentation/mixin`               |
| `AtomQuote`, `MoleculeQuote`, `OrganismQuote`, `TemplateQuote` | `/documentation/atomic-design/quote` |

## About

Initially, Bootstrap was needed to make the documentation work. Now we have a dedicated style but if you still want to use the Bootstrap one, you may need to install `tikuidoc-bootstrap` and change `tikui` by `bootstrap` in your `tikuiconfig.json`.
