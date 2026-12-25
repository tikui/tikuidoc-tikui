import type { ComponentChildren } from 'preact';

export interface NavbarProps {
  url?: string;
  title?: string;
  children?: ComponentChildren;
}

export interface NavbarItemProps {
  url?: string;
  name?: string;
  selected?: boolean;
}

export const Navbar = ({
  url = '[[TIKUI_BASEPATH]]index.html',
  title = 'Tikui',
  children,
}: NavbarProps) => (
  <header class="tikui-header">
    <div class="tikui-header--slot">
      <a class="tikui-title-brand" href={url}>
        {title}
      </a>
    </div>
    <div class="tikui-header--slot">
      <nav>
        <ul class="tikui-header-navigation">{children}</ul>
      </nav>
    </div>
  </header>
);

export const NavbarItem = ({
  url = '[[TIKUI_BASEPATH]]',
  name = url,
  selected = false,
}: NavbarItemProps) => (
  <li class="tikui-header-navigation--slot">
    <a class={selected ? 'tikui-header-item -selected' : 'tikui-header-item'} href={url}>
      <span class="tikui-header-item--text">{name}</span>
      <span class="tikui-header-item--feedback" />
    </a>
  </li>
);
