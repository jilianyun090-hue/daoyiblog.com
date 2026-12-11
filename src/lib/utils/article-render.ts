import type { Phase1ArticleContent } from '$lib/data/articles-content';

/** 对纯文本做 HTML 实体转义，防止任何注入 */
function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * 将包含站内语义内链 `[锚文本](/path/)`、`code` 与 **强调** 的段落安全转换为可点击 HTML。
 * 所有非白名单字符均先转义，只对内部安全路径生成原生 <a> 标签。
 */
export function renderArticleParagraph(raw: string): string {
  let out = escapeHtml(raw);

  // 1. 行内代码 `...`
  out = out.replace(/`([^`]+)`/g, '<code class="nx-inline-code">$1</code>');

  // 2. 加粗 **...**
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // 3. 安全锚文本链接 [label](href)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) => {
    const cleanHref = href.replace(/&amp;/g, '&');
    if (cleanHref.startsWith('/')) {
      return `<a href="${cleanHref}" class="nx-inline-link">${label}</a>`;
    }
    if (cleanHref.startsWith('https://')) {
      return `<a href="${cleanHref}" target="_blank" rel="nofollow noopener" class="nx-inline-link">${label}</a>`;
    }
    return label;
  });

  return out;
}

/** 去除 Markdown 标记与 URL 路径，计算文章对读者可见的准确总字数 */
export function countArticleVisibleChars(article: Phase1ArticleContent): number {
  const stripMarkup = (s: string) =>
    s
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
      .replace(/[`*]/g, '')
      .replace(/\s+/g, '');

  const answerLen = stripMarkup(article.directAnswer).length;
  const factsLen = article.factsTable.reduce(
    (sum, r) => sum + stripMarkup(r.dimension).length + stripMarkup(r.fact).length + stripMarkup(r.basis).length,
    0
  );
  const sectionsLen = article.sections.reduce(
    (sum, sec) =>
      sum +
      stripMarkup(sec.heading).length +
      sec.paragraphs.reduce((pSum, p) => pSum + stripMarkup(p).length, 0),
    0
  );
  const limitsLen = article.limitations.reduce((sum, l) => sum + stripMarkup(l).length, 0);

  return answerLen + factsLen + sectionsLen + limitsLen;
}
