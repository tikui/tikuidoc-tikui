import path from 'path';
import pug from 'pug';
import { describe, expect, it } from 'vitest';

const renderCode = pug.compileFile(path.resolve(__dirname, '..', 'part', 'code.pug'));

const HTML = { language: 'html', code: '&lt;p&gt;Hi&lt;/p&gt;', raw: '<p>Hi</p>' };
const PUG = { language: 'pug', code: 'p Hi &amp; bye', raw: 'p Hi & bye' };
const TSX = { language: 'tsx', code: '&lt;Hi /&gt;', raw: '<Hi />' };

const column = (language: string, code: string, escapedRaw: string) =>
  '<div class="tikui-line-section--column">' +
  `<pre class="doc-code-example"><code class="code language-${language}">${code}</code></pre>` +
  `<button class="tikui-button -small" onclick="copyCode(this)" data-code="${escapedRaw}">Copy</button>` +
  '</div>';

const section = (...columns: string[]) =>
  `<div class="tikui-line-section -s24">${columns.join('')}</div>`;

const HTML_COLUMN = column('html', HTML.code, '&lt;p&gt;Hi&lt;/p&gt;');
const PUG_COLUMN = column('pug', PUG.code, 'p Hi &amp; bye');
const TSX_COLUMN = column('tsx', TSX.code, '&lt;Hi /&gt;');

describe('Code part', () => {
  it('Should show HTML and Pug without code blocks', () => {
    const code = renderCode({
      htmlCode: HTML.code,
      htmlRaw: HTML.raw,
      pugCode: PUG.code,
      pugRaw: PUG.raw,
    });

    expect(code).toBe(section(HTML_COLUMN, PUG_COLUMN));
  });

  it.each([
    { codeBlocks: [HTML], columns: [HTML_COLUMN] },
    { codeBlocks: [PUG, HTML], columns: [PUG_COLUMN, HTML_COLUMN] },
    { codeBlocks: [HTML, PUG, TSX], columns: [HTML_COLUMN, PUG_COLUMN, TSX_COLUMN] },
  ])('Should show $codeBlocks.length given code block(s) in order', ({ codeBlocks, columns }) => {
    expect(renderCode({ codeBlocks })).toBe(section(...columns));
  });
});
