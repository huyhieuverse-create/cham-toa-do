import type { ArticleSection, LocalizedText } from '../types';

/**
 * Single-block rich text <-> structured articleSections conversion.
 *
 * Writers compose ONE flowing block:
 *   ## Tiêu đề mục lớn        -> new article section heading
 *   ### Tiêu đề phụ          -> sub-heading inside the section body
 *   ![Chú thích ảnh](/path)  -> inline photo with caption
 *   **đậm**  *nghiêng*  • danh sách  -> inline formatting (rendered by the article page)
 * Saving splits the block back into articleSections[] so the published
 * article keeps its structured, readable layout.
 */

export type RawItem = { p: string } | { img: { src: string; caption: string } };
export interface RawSection { heading: string; items: RawItem[]; }

export const IMAGE_RE = /^!\[([^\]]*)\]\((.+)\)\s*$/;

export function parseOne(text: string): RawSection[] {
  const sections: RawSection[] = [];
  let current: RawSection | null = null;
  let buf: string[] = [];
  const ensure = () => {
    if (!current) { current = { heading: '', items: [] }; sections.push(current); }
    return current;
  };
  const flush = () => {
    const joined = buf.join('\n').trim();
    buf = [];
    if (joined) ensure().items.push({ p: joined });
  };
  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim();
    const h2 = line.match(/^##\s+(.+)$/);
    const img = line.match(IMAGE_RE);
    if (h2) {
      flush();
      current = { heading: h2[1].trim(), items: [] };
      sections.push(current);
    } else if (img) {
      flush();
      ensure().items.push({ img: { caption: img[1].trim(), src: img[2].trim() } });
    } else if (line === '') {
      flush();
    } else {
      buf.push(rawLine);
    }
  }
  flush();
  return sections.length ? sections : [{ heading: '', items: [] }];
}

export function sectionsToText(sections: ArticleSection[], lang: 'vi' | 'en'): string {
  return (sections || []).map((s) => {
    const head = (s.heading?.[lang] || '').trim();
    const body = (s.body || []).map((p) => p[lang] || '').filter((x) => x.trim()).join('\n\n');
    return [head ? `## ${head}` : '', body].filter(Boolean).join('\n\n');
  }).filter(Boolean).join('\n\n');
}

const FALLBACK_HEADINGS = [
  { vi: 'Nội dung bài viết', en: 'Article content' },
  { vi: 'Điểm nhấn', en: 'Highlights' },
  { vi: 'Trải nghiệm thực tế', en: 'Experience' },
  { vi: 'Kinh nghiệm tham quan', en: 'Visiting tips' },
];

export function textToSections(viText: string, enText: string, prev: ArticleSection[] = []): ArticleSection[] {
  const viSecs = parseOne(viText);
  const enSecs = parseOne(enText);
  const n = Math.max(viSecs.length, enSecs.length, 1);
  const out: ArticleSection[] = [];
  for (let i = 0; i < n; i++) {
    const vs = viSecs[i] || { heading: '', items: [] as RawItem[] };
    const es = enSecs[i] || { heading: '', items: [] as RawItem[] };
    const heading: LocalizedText = {
      vi: vs.heading || prev[i]?.heading?.vi || FALLBACK_HEADINGS[i]?.vi || '',
      en: es.heading || prev[i]?.heading?.en || FALLBACK_HEADINGS[i]?.en || vs.heading || '',
    };
    const m = Math.max(vs.items.length, es.items.length);
    const body: LocalizedText[] = [];
    for (let j = 0; j < m; j++) {
      const viItem = vs.items[j];
      const enItem = es.items[j];
      if (viItem && 'img' in viItem) {
        const md = `![${viItem.img.caption}](${viItem.img.src})`;
        body.push({ vi: md, en: md });
      } else if (enItem && 'img' in enItem) {
        const md = `![${enItem.img.caption}](${enItem.img.src})`;
        body.push({ vi: md, en: md });
      } else {
        body.push({
          vi: viItem && 'p' in viItem ? viItem.p : '',
          en: enItem && 'p' in enItem ? enItem.p : '',
        });
      }
    }
    out.push({ heading, body });
  }
  // drop trailing fully-empty sections created by trailing blank text
  while (out.length > 1) {
    const last = out[out.length - 1];
    const empty = !last.heading.vi.trim() && !last.heading.en.trim() && last.body.every((b) => !b.vi.trim() && !b.en.trim());
    if (!empty) break;
    out.pop();
  }
  return out;
}

/** Flat block list for live preview rendering. */
export type PreviewBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'img'; src: string; caption: string };

export function parseBlocks(text: string): PreviewBlock[] {
  const blocks: PreviewBlock[] = [];
  let buf: string[] = [];
  const flush = () => {
    const joined = buf.join('\n').trim();
    buf = [];
    if (!joined) return;
    const h3 = joined.match(/^###\s+(.+)$/s);
    if (h3) { blocks.push({ type: 'h3', text: h3[1].trim() }); return; }
    blocks.push({ type: 'p', text: joined });
  };
  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim();
    const h2 = line.match(/^##\s+(.+)$/);
    const img = line.match(IMAGE_RE);
    if (h2) { flush(); blocks.push({ type: 'h2', text: h2[1].trim() }); }
    else if (img) { flush(); blocks.push({ type: 'img', caption: img[1].trim(), src: img[2].trim() }); }
    else if (line === '') flush();
    else buf.push(rawLine);
  }
  flush();
  return blocks;
}

/* ---------------- Google Docs-style WYSIWYG <-> Markdown-lite conversion ---------------- */

export function escapeHtml(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeImgUrl(url: string): string {
  const u = String(url || '').trim();
  if (/^(https?:\/\/|\/|assets\/|data:image\/)/i.test(u)) return u;
  return '';
}

function resolveEditorImgSrc(src: string): string {
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  const base = import.meta.env.BASE_URL || '/';
  if (src.startsWith(base)) return src;
  return `${base}${src.replace(/^\/+/, '')}`;
}

export function buildEditorFigureHtml(src: string, caption: string): string {
  const safe = safeImgUrl(src);
  if (!safe) return '';
  const escSrc = escapeHtml(safe);
  const escDisplaySrc = escapeHtml(resolveEditorImgSrc(safe));
  const escCap = escapeHtml(caption.trim());
  return `<figure contenteditable="false" class="ctd-editor-fig" data-ctd-img="1" data-src="${escSrc}" data-caption="${escCap}"><img src="${escDisplaySrc}" alt="${escCap}" draggable="false" />${escCap ? `<figcaption>${escCap}</figcaption>` : ''}<button type="button" class="ctd-fig-del" data-ctd-remove-img="1" aria-label="Xoá ảnh" title="Xoá ảnh">×</button></figure>`;
}

export function inlineMarkdownToHtml(text: string): string {
  const escaped = escapeHtml(text);
  // Protect bold/underline/italic without exposing raw markdown markers inside the editor.
  return escaped
    .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_\n]+?)__/g, '<u>$1</u>')
    .replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/\n/g, '<br>');
}

export function markdownToEditorHtml(md: string): string {
  const src = String(md || '').replace(/\r\n/g, '\n');
  if (!src.trim()) return '<p><br></p>';

  const lines = src.split('\n');
  const out: string[] = [];
  let paraBuf: string[] = [];
  let ulBuf: string[] = [];
  let olBuf: string[] = [];

  const flushPara = () => {
    if (!paraBuf.length) return;
    out.push(`<p>${inlineMarkdownToHtml(paraBuf.join('\n'))}</p>`);
    paraBuf = [];
  };
  const flushUl = () => {
    if (!ulBuf.length) return;
    out.push(`<ul>${ulBuf.map((item) => `<li>${inlineMarkdownToHtml(item)}</li>`).join('')}</ul>`);
    ulBuf = [];
  };
  const flushOl = () => {
    if (!olBuf.length) return;
    out.push(`<ol>${olBuf.map((item) => `<li>${inlineMarkdownToHtml(item)}</li>`).join('')}</ol>`);
    olBuf = [];
  };
  const flushAll = () => { flushPara(); flushUl(); flushOl(); };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushAll();
      continue;
    }
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      flushAll();
      out.push(`<h2>${inlineMarkdownToHtml(h2[1].trim())}</h2>`);
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flushAll();
      out.push(`<h3>${inlineMarkdownToHtml(h3[1].trim())}</h3>`);
      continue;
    }
    const img = line.match(IMAGE_RE);
    if (img) {
      flushAll();
      const fig = buildEditorFigureHtml(img[2].trim(), img[1].trim());
      if (fig) out.push(fig);
      continue;
    }
    const ul = line.match(/^[•\-*]\s+(.+)$/);
    if (ul) {
      flushPara();
      flushOl();
      ulBuf.push(ul[1]);
      continue;
    }
    const ol = line.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      flushPara();
      flushUl();
      olBuf.push(ol[1]);
      continue;
    }
    flushUl();
    flushOl();
    paraBuf.push(rawLine);
  }
  flushAll();
  return out.length ? out.join('') : '<p><br></p>';
}

function serializeInlineNode(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return (node.nodeValue || '').replace(/\u00A0/g, ' ');
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  const el = node as HTMLElement;
  const tag = el.tagName.toUpperCase();
  if (tag === 'BR') return '\n';
  if (tag === 'BUTTON' || el.dataset?.ctdRemoveImg === '1') return '';
  if (tag === 'IMG') {
    const safe = safeImgUrl(el.getAttribute('src') || '');
    if (!safe) return '';
    return `![${(el.getAttribute('alt') || '').trim()}](${safe})`;
  }

  let inner = '';
  el.childNodes.forEach((child) => {
    inner += serializeInlineNode(child);
  });
  if (!inner) return '';

  const style = el.getAttribute('style') || '';
  const isBoldTag = tag === 'STRONG' || tag === 'B';
  const isItalicTag = tag === 'EM' || tag === 'I';
  const isUnderlineTag = tag === 'U';
  const isBoldStyle = /font-weight\s*:\s*(bold|bolder|[6-9]\d\d)/i.test(style);
  const isItalicStyle = /font-style\s*:\s*italic/i.test(style);
  const isUnderlineStyle = /text-decoration[^;]*underline/i.test(style);

  // Avoid wrapping pure whitespace with markers
  if (!inner.trim()) return inner;

  let res = inner;
  if (isUnderlineTag || isUnderlineStyle) {
    res = res.replace(/^(\s*)([\s\S]*?)(\s*)$/, '$1__$2__$3');
  }
  if (isItalicTag || isItalicStyle) {
    res = res.replace(/^(\s*)([\s\S]*?)(\s*)$/, '$1*$2*$3');
  }
  if (isBoldTag || isBoldStyle) {
    res = res.replace(/^(\s*)([\s\S]*?)(\s*)$/, '$1**$2**$3');
  }
  return res;
}

const BLOCK_TAGS = new Set(['P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'FIGURE', 'BLOCKQUOTE']);

function hasBlockChild(el: HTMLElement): boolean {
  for (const child of Array.from(el.children)) {
    if (BLOCK_TAGS.has(child.tagName.toUpperCase())) return true;
  }
  return false;
}

function serializeBlockNodes(container: Node): string[] {
  const blocks: string[] = [];
  let inlineBuf = '';

  const flushInline = () => {
    const cleaned = inlineBuf.replace(/\n{3,}/g, '\n\n').trim();
    inlineBuf = '';
    if (cleaned) blocks.push(cleaned);
  };

  container.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      inlineBuf += (node.nodeValue || '').replace(/\u00A0/g, ' ');
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const tag = el.tagName.toUpperCase();

    if (tag === 'FIGURE' || el.dataset?.ctdImg === '1') {
      flushInline();
      const imgEl = el.querySelector('img');
      const capEl = el.querySelector('figcaption');
      const src = safeImgUrl(el.dataset?.src || imgEl?.getAttribute('src') || '');
      const cap = (el.dataset?.caption ?? capEl?.textContent ?? imgEl?.getAttribute('alt') ?? '').trim();
      if (src) blocks.push(`![${cap}](${src})`);
      return;
    }
    if (tag === 'IMG') {
      flushInline();
      const src = safeImgUrl(el.getAttribute('src') || '');
      const cap = (el.getAttribute('alt') || '').trim();
      if (src) blocks.push(`![${cap}](${src})`);
      return;
    }
    if (tag === 'H1' || tag === 'H2') {
      flushInline();
      const txt = Array.from(el.childNodes).map(serializeInlineNode).join('').replace(/\n+/g, ' ').trim();
      // Strip accidental leading bold markers on headings
      const clean = txt.replace(/^\*\*([\s\S]+)\*\*$/, '$1').trim();
      if (clean) blocks.push(`## ${clean}`);
      return;
    }
    if (tag === 'H3' || tag === 'H4') {
      flushInline();
      const txt = Array.from(el.childNodes).map(serializeInlineNode).join('').replace(/\n+/g, ' ').trim();
      const clean = txt.replace(/^\*\*([\s\S]+)\*\*$/, '$1').trim();
      if (clean) blocks.push(`### ${clean}`);
      return;
    }
    if (tag === 'UL') {
      flushInline();
      const items = Array.from(el.children)
        .filter((c) => c.tagName.toUpperCase() === 'LI')
        .map((li) => Array.from(li.childNodes).map(serializeInlineNode).join('').replace(/\n+/g, ' ').trim())
        .filter(Boolean)
        .map((txt) => `• ${txt.replace(/^[•\-*]\s*/, '')}`);
      if (items.length) blocks.push(items.join('\n'));
      return;
    }
    if (tag === 'OL') {
      flushInline();
      const items = Array.from(el.children)
        .filter((c) => c.tagName.toUpperCase() === 'LI')
        .map((li) => Array.from(li.childNodes).map(serializeInlineNode).join('').replace(/\n+/g, ' ').trim())
        .filter(Boolean)
        .map((txt, idx) => `${idx + 1}. ${txt.replace(/^\d+\.\s*/, '')}`);
      if (items.length) blocks.push(items.join('\n'));
      return;
    }
    if (tag === 'P' || tag === 'DIV' || tag === 'BLOCKQUOTE') {
      flushInline();
      if (hasBlockChild(el)) {
        blocks.push(...serializeBlockNodes(el));
      } else {
        const txt = Array.from(el.childNodes).map(serializeInlineNode).join('').replace(/\n+$/, '').trim();
        if (txt) blocks.push(txt);
      }
      return;
    }
    inlineBuf += serializeInlineNode(el);
  });

  flushInline();
  return blocks;
}

export function editorHtmlToMarkdown(root: HTMLElement): string {
  return serializeBlockNodes(root).join('\n\n').trim();
}
