import katex from 'katex';

const escapeHtml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export function renderInlineMath(input: string): string {
  return input
    .split(/\$([^$]+)\$/g)
    .map((segment, i) =>
      i % 2 === 1
        ? katex.renderToString(segment, { throwOnError: false, displayMode: false })
        : escapeHtml(segment),
    )
    .join('');
}