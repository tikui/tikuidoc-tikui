import type { ComponentChildren } from 'preact';
import { Reload } from '@tikui/core/tsx';

export interface LayoutProps {
  title?: string;
  children?: ComponentChildren;
}

export const Layout = ({ title = 'Tikui', children }: LayoutProps) => (
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
      <meta name="description" content="Tikui is a Pattern Library generator." />
      <link rel="stylesheet" href="[[TIKUI_BASEPATH]]documentation/style.css" />
      <link
        rel="stylesheet"
        href="[[TIKUI_BASEPATH]]documentation/lib/@fontsource/montserrat/index.css"
      />
      <link
        rel="stylesheet"
        href="[[TIKUI_BASEPATH]]documentation/lib/@fontsource/montserrat/700.css"
      />
      <link rel="stylesheet" href="[[TIKUI_BASEPATH]]documentation/lib/prismjs/prism-okaidia.css" />
    </head>
    <body>
      <div class="tikui-template-page">{children}</div>
      <Reload />
      <script src="[[TIKUI_BASEPATH]]documentation/lib/prismjs/prism.js" />
      <script src="[[TIKUI_BASEPATH]]documentation/scripts/tikui.js" />
    </body>
  </html>
);
