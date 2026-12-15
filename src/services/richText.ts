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
