import { useRef, useState } from 'react';
import { Bold, CornerDownLeft, Eye, EyeOff, ImagePlus, Italic, List, Pilcrow, Type, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fileToCompressedDataUrl } from '../services/contentStore';
import { parseBlocks } from '../services/richText';
import { SafeImage } from './Logo';

/** **bold** / *italic* inline rendering for preview + article pages. */
export function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g).map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) return <strong key={i}>{seg.slice(2, -2)}</strong>;
    if (seg.startsWith('*') && seg.endsWith('*') && seg.length > 2) return <em key={i}>{seg.slice(1, -1)}</em>;
    return <span key={i}>{seg.split('\n').map((line, li) => (<span key={li}>{li > 0 && <br />}{line}</span>))}</span>;
  });
}

function Preview({ text }: { text: string }) {
  const blocks = parseBlocks(text);
  if (!blocks.length) return <p className="text-meta italic text-[13px]">…</p>;
  return (
    <div className="article-body">
      {blocks.map((b, i) => {
        if (b.type === 'h2') return <h3 key={i} className="!font-serif !text-[24px] !font-bold !text-primaryDark mt-6 first:mt-0 mb-3" style={{ lineHeight: 1.25 }}>{renderInline(b.text)}</h3>;
        if (b.type === 'h3') return <h4 key={i} className="!font-serif !text-[18px] !font-bold !text-primaryDark mt-5 first:mt-0 mb-2">{renderInline(b.text)}</h4>;
        if (b.type === 'img') return (
          <figure key={i} className="my-5">
            <div className="rounded-2xl overflow-hidden border border-line"><SafeImage src={b.src} alt={b.caption} className="w-full max-h-[360px] object-cover" /></div>
            {b.caption && <figcaption className="mt-2 text-center text-[12.5px] italic text-meta">{b.caption}</figcaption>}
          </figure>
        );
        return <p key={i}>{renderInline(b.text)}</p>;
      })}
    </div>
  );
}

/**
 * One-block rich text editor: write freely in a single flowing block.
 * Toolbar formats the current selection (bold/italic), turns the current
 * line into a heading, starts lists/paragraphs and inserts photos inline.
 */
export default function RichTextBlock({ value, onChange, placeholder, rows = 14 }: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  const { lang } = useApp();
  const taRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(false);
  const [showImg, setShowImg] = useState(false);
  const [imgUrl, setImgUrl] = useState('');
  const [imgCap, setImgCap] = useState('');

  const apply = (fn: (text: string, s: number, e: number) => string) => {
    const ta = taRef.current; if (!ta) return;
    const s = ta.selectionStart ?? ta.value.length;
    const e = ta.selectionEnd ?? s;
    onChange(fn(ta.value, s, e));
    window.requestAnimationFrame(() => ta.focus());
  };
  const insertAtCursor = (insert: string) => apply((text, s, e) => text.slice(0, s) + insert + text.slice(e));
  const lineRange = (text: string, s: number) => {
    const start = text.lastIndexOf('\n', s - 1) + 1;
    let end = text.indexOf('\n', s); if (end === -1) end = text.length;
    return { start, end };
  };
  const setHeading = (prefix: string) => apply((text, s, e) => {
    const { start, end } = lineRange(text, s);
    const line = text.slice(start, end).replace(/^#{2,3}\s*/, '');
    return text.slice(0, start) + prefix + line + text.slice(end);
  });
  const insertImage = (src: string, caption: string) => {
    const cap = caption.trim() || (lang === 'vi' ? 'Ảnh trong bài' : 'Photo');
    insertAtCursor(`\n\n![${cap}](${src})\n\n`);
  };
  const onUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    const cap = lang === 'vi' ? 'Ảnh trong bài' : 'Photo';
    const blocks: string[] = [];
    for (const f of [...files].slice(0, 6)) {
      const url = await fileToCompressedDataUrl(f);
      blocks.push(`![${cap}](${url})`);
    }
    insertAtCursor('\n\n' + blocks.join('\n\n') + '\n\n');
  };

  const toolBtn = "inline-flex items-center gap-1.5 rounded-lg border border-line bg-beige px-2.5 py-1.5 text-[12px] font-semibold text-primaryDark hover:border-primary hover:bg-white transition-colors";
  const wordCount = value.trim() ? value.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-white px-2.5 py-2">
        <span className="text-[10.5px] font-bold uppercase tracking-wider text-meta mr-1 flex items-center gap-1"><Type size={12} />{lang === 'vi' ? 'Định dạng:' : 'Format:'}</span>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'In đậm phần đang chọn' : 'Bold selection'}
          onClick={() => apply((t, s, e) => t.slice(0, s) + '**' + (t.slice(s, e) || (lang === 'vi' ? 'chữ đậm' : 'bold text')) + '**' + t.slice(e))}>
          <Bold size={13} /> B
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'In nghiêng phần đang chọn' : 'Italic selection'}
          onClick={() => apply((t, s, e) => t.slice(0, s) + '*' + (t.slice(s, e) || (lang === 'vi' ? 'chữ nghiêng' : 'italic text')) + '*' + t.slice(e))}>
          <Italic size={13} /> I
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Biến dòng hiện tại thành tiêu đề mục lớn' : 'Make current line a section heading'}
          onClick={() => setHeading('## ')}>H2</button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Biến dòng hiện tại thành tiêu đề phụ' : 'Make current line a sub-heading'}
          onClick={() => setHeading('### ')}>H3</button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Đánh dấu chấm đầu dòng' : 'Bullet lines'}
          onClick={() => apply((t, s, e) => {
            const selStart = s === e ? lineRange(t, s).start : s;
            const selEnd = s === e ? lineRange(t, s).end : e;
            const sel = t.slice(selStart, selEnd);
            const bulleted = sel.split('\n').map((l) => (l.trim() ? '• ' + l.replace(/^•\s*/, '') : l)).join('\n');
            return t.slice(0, selStart) + bulleted + t.slice(selEnd);
          })}>
          <List size={13} /> {lang === 'vi' ? 'Danh sách' : 'List'}
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Đoạn mới (cách một dòng trống)' : 'New paragraph (blank line)'}
          onClick={() => insertAtCursor('\n\n')}>
          <Pilcrow size={13} /> {lang === 'vi' ? 'Đoạn mới' : 'Paragraph'}
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Xuống dòng trong cùng đoạn' : 'Line break'}
          onClick={() => insertAtCursor('\n')}>
          <CornerDownLeft size={13} />
        </button>
        <span className="mx-1 h-5 w-px bg-line hidden sm:inline-block" />
        <button type="button" className={toolBtn + ' !border-sage/70'} title={lang === 'vi' ? 'Chèn ảnh ngay tại vị trí con trỏ' : 'Insert a photo at the cursor'}
          onClick={() => setShowImg((v) => !v)}>
          <ImagePlus size={13} /> {lang === 'vi' ? 'Chèn ảnh' : 'Insert photo'}
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Tải ảnh lên và chèn vào bài' : 'Upload and insert a photo'}
          onClick={() => fileRef.current?.click()}>
          <Upload size={13} /> {lang === 'vi' ? 'Tải ảnh lên' : 'Upload'}
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => onUpload(e.target.files)} />
        <button type="button" onClick={() => setPreview((v) => !v)}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition-colors ${preview ? 'bg-primary text-white' : 'bg-sage/25 text-primaryDark hover:bg-sage/45'}`}>
          {preview ? <EyeOff size={13} /> : <Eye size={13} />} {preview ? (lang === 'vi' ? 'Sửa văn bản' : 'Back to editing') : (lang === 'vi' ? 'Xem trước' : 'Preview')}
        </button>
      </div>

      {showImg && (
        <div className="mt-2 flex flex-col sm:flex-row gap-2 rounded-xl border border-sage/60 bg-beige2/70 p-3">
          <input value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} placeholder="https://… (URL ảnh)" className="flex-1 rounded-lg border border-line bg-white px-3 py-2 text-[13px] outline-none focus:border-primary" />
          <input value={imgCap} onChange={(e) => setImgCap(e.target.value)} placeholder={lang === 'vi' ? 'Chú thích ảnh (tuỳ chọn)' : 'Caption (optional)'} className="sm:w-[200px] rounded-lg border border-line bg-white px-3 py-2 text-[13px] outline-none focus:border-primary" />
          <button type="button" disabled={!imgUrl.trim()} onClick={() => { insertImage(imgUrl.trim(), imgCap); setImgUrl(''); setImgCap(''); setShowImg(false); }}
            className="rounded-lg bg-primary text-white px-4 py-2 text-[12.5px] font-bold disabled:opacity-40 hover:bg-primaryDark transition-colors inline-flex items-center justify-center gap-1.5"><ImagePlus size={13} />{lang === 'vi' ? 'Chèn vào bài' : 'Insert'}</button>
          <button type="button" onClick={() => setShowImg(false)} aria-label={lang === 'vi' ? 'Đóng' : 'Close'} className="rounded-lg border border-line bg-white px-2.5 text-meta hover:text-primaryDark"><X size={14} /></button>
        </div>
      )}

      {preview ? (
        <div className="mt-3 rounded-xl border border-sage/60 bg-beige/60 p-5 sm:p-6 max-h-[640px] overflow-y-auto">
          <Preview text={value} />
        </div>
      ) : (
        <textarea ref={taRef} data-rich-active="1" rows={rows} value={value}
          placeholder={placeholder || (lang === 'vi'
            ? 'Viết liền một mạch ở đây…\n\nBôi chọn chữ rồi bấm Đậm/Nghiêng. Gõ “## ” ở đầu dòng để thành tiêu đề mục. Bấm “Chèn ảnh” để thêm ảnh giữa bài.'
            : 'Write everything in one flowing block…\n\nSelect text then Bold/Italic. Type “## ” at line start for a section heading. Use “Insert photo” to add images inline.')}
          onChange={(e) => onChange(e.target.value)}
          className="mt-3 w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] leading-[1.85] outline-none focus:border-primary focus:ring-2 focus:ring-sage/40 transition resize-y min-h-[300px] placeholder:text-[#5A6B5A]" />
      )}
      <div className="mt-2 flex items-center justify-between text-[11.5px] text-meta">
        <span>{wordCount} {lang === 'vi' ? 'từ' : 'words'} · {lang === 'vi' ? 'Dòng trống = đoạn mới · ## = tiêu đề mục · ![chú thích](ảnh) = ảnh giữa bài' : 'Blank line = new paragraph · ## = heading · ![caption](photo) = inline photo'}</span>
        <span className="tabular">{value.length} {lang === 'vi' ? 'ký tự' : 'chars'}</span>
      </div>
    </div>
  );
}
