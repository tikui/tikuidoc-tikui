import type { ComponentChildren } from 'preact';
import { Layout } from './Layout';

export interface LayoutAtomicProps {
  title?: string;
  header?: ComponentChildren;
  children?: ComponentChildren;
}

export const LayoutAtomic = ({ title, header, children }: LayoutAtomicProps) => (
  <Layout title={title}>
    <div class="tikui-template-page--header">
      <div class="tikui-template-page--header-container">{header}</div>
    </div>
    <div class="tikui-template-page--body" data-navigable>
      <div class="tikui-template-page--container">
        <div class="tikui-template-page--container-content">{children}</div>
      </div>
    </div>
  </Layout>
);
