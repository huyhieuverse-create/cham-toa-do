import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bold, Eye, EyeOff, ImagePlus, Italic, List, ListOrdered,
  Redo2, Underline, Undo2, Upload, X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fileToCompressedDataUrl } from '../services/contentStore';
import {
  buildEditorFigureHtml,
  editorHtmlToMarkdown,
  markdownToEditorHtml,
  parseBlocks,
  safeImgUrl,
} from '../services/richText';
import { useUndoRedo } from '../utils/useUndoRedo';
import { SafeImage } from './Logo';
import ImageCropModal, { type CropResult } from './ImageCropModal';

/** **bold** / __underline__ / *italic* inline rendering for preview + article pages. */
export function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|__[^_\n]+__|\*[^*\n]+\*)/g).map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) return <strong key={i}>{seg.slice(2, -2)}</strong>;
    if (seg.startsWith('__') && seg.endsWith('__') && seg.length > 4) return <u key={i}>{seg.slice(2, -2)}</u>;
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
            <div className="rounded-2xl overflow-hidden border border-line bg-beige2"><SafeImage src={b.src} alt={b.caption} className="w-full max-h-[520px] object-contain bg-beige2" /></div>
            {b.caption && <figcaption className="mt-2 text-center text-[12.5px] italic text-meta">{b.caption}</figcaption>}
          </figure>
        );
        return <p key={i}>{renderInline(b.text)}</p>;
      })}
    </div>
  );
}

interface ActiveFormats {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  block: 'p' | 'h2' | 'h3';
  ul: boolean;
  ol: boolean;
}

const DEFAULT_FORMATS: ActiveFormats = {
  bold: false, italic: false, underline: false, block: 'p', ul: false, ol: false,
};

function placeCaretAtEnd(el: HTMLElement) {
  try {
    const sel = window.getSelection();
    if (!sel) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  } catch { /* ignore */ }
}

/**
 * Google Docs-style WYSIWYG rich text editor.
 * Renders Bold, Italic, Underline, Headings, Lists, and Images visually with
 * zero visible markdown markers (** / * / ## / ![...]), while emitting the
 * existing markdown-lite string format for 100% storage backwards compatibility.
 */
export default function RichTextBlock({ value, onChange, placeholder, rows = 14 }: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  const { lang } = useApp();
  const editorRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const compositionRef = useRef(false);
  const lastEmittedRef = useRef<string>(value);
  const savedRangeRef = useRef<Range | null>(null);
  const history = useUndoRedo<string>(100, 400);

  const [preview, setPreview] = useState(false);
  const [showImg, setShowImg] = useState(false);
  const [imgUrl, setImgUrl] = useState('');
  const [imgCap, setImgCap] = useState('');
  const [active, setActive] = useState<ActiveFormats>(DEFAULT_FORMATS);
  const [cropQueue, setCropQueue] = useState<{ files: File[]; index: number } | null>(null);

  const syncDomFromValue = useCallback((md: string) => {
    const el = editorRef.current;
    if (!el) return;
    el.innerHTML = markdownToEditorHtml(md);
    lastEmittedRef.current = md;
  }, []);

  // Hydrate contentEditable on mount or external value changes (VI<->EN tab switch, parent undo/redo)
  useEffect(() => {
    if (preview) return;
    const el = editorRef.current;
    if (!el) return;
    if (value !== lastEmittedRef.current || !el.innerHTML) {
      syncDomFromValue(value);
    }
  }, [value, preview, syncDomFromValue]);

  // Update toolbar active format highlights as cursor/selection moves
  const refreshActiveFormats = useCallback(() => {
    const el = editorRef.current;
    const sel = window.getSelection();
    if (!el || !sel || !sel.rangeCount || !el.contains(sel.anchorNode)) return;
    let block: 'p' | 'h2' | 'h3' = 'p';
    let node: Node | null = sel.anchorNode;
    while (node && node !== el) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = (node as HTMLElement).tagName.toUpperCase();
        if (tag === 'H2' || tag === 'H1') { block = 'h2'; break; }
        if (tag === 'H3' || tag === 'H4') { block = 'h3'; break; }
      }
      node = node.parentNode;
    }
    let bold = false; let italic = false; let underline = false; let ul = false; let ol = false;
    try {
      bold = document.queryCommandState('bold');
      italic = document.queryCommandState('italic');
      underline = document.queryCommandState('underline');
      ul = document.queryCommandState('insertUnorderedList');
      ol = document.queryCommandState('insertOrderedList');
    } catch { /* ignore */ }
    setActive({ bold, italic, underline, block, ul, ol });
  }, []);

  useEffect(() => {
    document.addEventListener('selectionchange', refreshActiveFormats);
    return () => document.removeEventListener('selectionchange', refreshActiveFormats);
  }, [refreshActiveFormats]);

  const emitChange = useCallback((pushHistory: boolean, immediate = false) => {
    const el = editorRef.current;
    if (!el) return;
    const prev = lastEmittedRef.current;
    const next = editorHtmlToMarkdown(el);
    if (next === prev) return;
    if (pushHistory) history.push(prev, { immediate });
    lastEmittedRef.current = next;
    onChange(next);
  }, [history, onChange]);

  const saveSelection = () => {
    const el = editorRef.current;
    const sel = window.getSelection();
    if (!el || !sel || !sel.rangeCount || !el.contains(sel.anchorNode)) return;
    savedRangeRef.current = sel.getRangeAt(0).cloneRange();
  };

  const restoreSelection = () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (savedRangeRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const execFormat = (cmd: string, val?: string) => {
    const el = editorRef.current;
    if (!el || preview) return;
    el.focus();
    history.push(lastEmittedRef.current, { immediate: true });
    try {
      document.execCommand(cmd, false, val);
    } catch { /* ignore */ }
    emitChange(false);
    refreshActiveFormats();
  };

  const setBlockTag = (tag: 'P' | 'H2' | 'H3') => {
    execFormat('formatBlock', tag);
  };

  const doUndo = useCallback(() => {
    const prev = history.undo(lastEmittedRef.current);
    if (prev === null) return false;
    lastEmittedRef.current = prev;
    if (editorRef.current) {
      editorRef.current.innerHTML = markdownToEditorHtml(prev);
      editorRef.current.focus();
      placeCaretAtEnd(editorRef.current);
    }
    onChange(prev);
    refreshActiveFormats();
    return true;
  }, [history, onChange, refreshActiveFormats]);

  const doRedo = useCallback(() => {
    const next = history.redo(lastEmittedRef.current);
    if (next === null) return false;
    lastEmittedRef.current = next;
    if (editorRef.current) {
      editorRef.current.innerHTML = markdownToEditorHtml(next);
      editorRef.current.focus();
      placeCaretAtEnd(editorRef.current);
    }
    onChange(next);
    refreshActiveFormats();
    return true;
  }, [history, onChange, refreshActiveFormats]);

  const insertHtmlBlocks = (htmlBlocks: string) => {
    const el = editorRef.current;
    if (!el || !htmlBlocks) return;
    history.push(lastEmittedRef.current, { immediate: true });
    restoreSelection();
    const insertion = `${htmlBlocks}<p><br></p>`;
    try {
      const ok = document.execCommand('insertHTML', false, insertion);
      if (!ok) {
        el.insertAdjacentHTML('beforeend', insertion);
      }
    } catch {
      el.insertAdjacentHTML('beforeend', insertion);
    }
    savedRangeRef.current = null;
    emitChange(false);
    placeCaretAtEnd(el);
  };

  const insertImage = (src: string, caption: string) => {
    const safe = safeImgUrl(src);
    if (!safe) return;
    const cap = caption.trim() || (lang === 'vi' ? 'Ảnh trong bài' : 'Photo');
    const figHtml = buildEditorFigureHtml(safe, cap);
    insertHtmlBlocks(figHtml);
  };

  const onUpload = (files: FileList | null) => {
    if (!files?.length) return;
    const list = [...files].slice(0, 6);
    if (fileRef.current) fileRef.current.value = '';
    setCropQueue({ files: list, index: 0 });
  };

  const handleCropConfirm = (res: CropResult) => {
    const cap = lang === 'vi' ? 'Ảnh trong bài' : 'Photo';
    const fig = buildEditorFigureHtml(res.dataUrl, cap);
    if (fig) insertHtmlBlocks(fig);
    const q = cropQueue;
    if (q && q.index + 1 < q.files.length) {
      setCropQueue({ ...q, index: q.index + 1 });
    } else {
      setCropQueue(null);
    }
  };

  const handleCropSkipAll = async () => {
    const q = cropQueue;
    setCropQueue(null);
    if (!q) return;
    const cap = lang === 'vi' ? 'Ảnh trong bài' : 'Photo';
    const figs: string[] = [];
    for (const f of q.files.slice(q.index)) {
      const url = await fileToCompressedDataUrl(f);
      const fig = buildEditorFigureHtml(url, cap);
      if (fig) figs.push(fig);
    }
    if (figs.length) insertHtmlBlocks(figs.join(''));
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const html = e.clipboardData.getData('text/html');
    const plain = e.clipboardData.getData('text/plain');
    history.push(lastEmittedRef.current, { immediate: true });

    let cleanHtml = '';
    if (html) {
      try {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const md = editorHtmlToMarkdown(doc.body);
        if (md) cleanHtml = markdownToEditorHtml(md);
      } catch { /* fall back to plain text */ }
    }
    if (!cleanHtml && plain) {
      cleanHtml = markdownToEditorHtml(plain);
    }
    if (!cleanHtml) return;

    try {
      const ok = document.execCommand('insertHTML', false, cleanHtml);
      if (!ok && editorRef.current) {
        editorRef.current.insertAdjacentHTML('beforeend', cleanHtml);
      }
    } catch {
      editorRef.current?.insertAdjacentHTML('beforeend', cleanHtml);
    }
    emitChange(false);
    refreshActiveFormats();
  };

  const handleEditorClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const delBtn = target.closest('[data-ctd-remove-img="1"]') as HTMLElement | null;
    if (delBtn) {
      e.preventDefault();
      e.stopPropagation();
      const fig = delBtn.closest('figure');
      if (fig) {
        history.push(lastEmittedRef.current, { immediate: true });
        fig.remove();
        emitChange(false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const mod = e.ctrlKey || e.metaKey;
    if (!mod) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      doUndo();
      return;
    }
    if (k === 'y' || (k === 'z' && e.shiftKey)) {
      e.preventDefault();
      e.stopPropagation();
      doRedo();
      return;
    }
    if (k === 'b') { e.preventDefault(); execFormat('bold'); return; }
    if (k === 'i') { e.preventDefault(); execFormat('italic'); return; }
    if (k === 'u') { e.preventDefault(); execFormat('underline'); return; }
  };

  const wordCount = value.trim() ? value.trim().split(/\s+/).filter(Boolean).length : 0;
  const isEmpty = !value.trim();
  const minHeightPx = Math.max(280, Math.round(rows * 22));

  const btnCls = (on = false) =>
    `inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[12px] font-semibold transition-colors disabled:opacity-35 disabled:cursor-not-allowed ${
      on
        ? 'border-primary bg-primary text-white shadow-sm'
        : 'border-transparent bg-transparent text-primaryDark hover:bg-beige hover:border-line'
    }`;

  return (
    <div>
      {/* Clean Google Docs-style toolbar */}
      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-line bg-white px-2 py-1.5 shadow-sm">
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={doUndo} disabled={!history.canUndo || preview}
          className={btnCls(false)} title={lang === 'vi' ? 'Hoàn tác (Ctrl+Z)' : 'Undo (Ctrl+Z)'} aria-label={lang === 'vi' ? 'Hoàn tác' : 'Undo'}>
          <Undo2 size={15} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={doRedo} disabled={!history.canRedo || preview}
          className={btnCls(false)} title={lang === 'vi' ? 'Làm lại (Ctrl+Y)' : 'Redo (Ctrl+Y)'} aria-label={lang === 'vi' ? 'Làm lại' : 'Redo'}>
          <Redo2 size={15} />
        </button>

        <span className="mx-1 h-5 w-px bg-line hidden sm:inline-block" />

        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setBlockTag('P')} disabled={preview}
          className={btnCls(active.block === 'p' && !active.ul && !active.ol)} title={lang === 'vi' ? 'Văn bản thường' : 'Normal text'}>
          {lang === 'vi' ? 'Thường' : 'Normal'}
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setBlockTag('H2')} disabled={preview}
          className={btnCls(active.block === 'h2')} title={lang === 'vi' ? 'Tiêu đề mục lớn' : 'Section heading'}>
          {lang === 'vi' ? 'Tiêu đề' : 'Heading'}
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setBlockTag('H3')} disabled={preview}
          className={btnCls(active.block === 'h3')} title={lang === 'vi' ? 'Tiêu đề phụ' : 'Subheading'}>
          {lang === 'vi' ? 'Tiêu đề phụ' : 'Subheading'}
        </button>

        <span className="mx-1 h-5 w-px bg-line hidden sm:inline-block" />

        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execFormat('bold')} disabled={preview}
          className={btnCls(active.bold)} title={lang === 'vi' ? 'In đậm (Ctrl+B)' : 'Bold (Ctrl+B)'} aria-label={lang === 'vi' ? 'In đậm' : 'Bold'}>
          <Bold size={15} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execFormat('italic')} disabled={preview}
          className={btnCls(active.italic)} title={lang === 'vi' ? 'In nghiêng (Ctrl+I)' : 'Italic (Ctrl+I)'} aria-label={lang === 'vi' ? 'In nghiêng' : 'Italic'}>
          <Italic size={15} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execFormat('underline')} disabled={preview}
          className={btnCls(active.underline)} title={lang === 'vi' ? 'Gạch chân (Ctrl+U)' : 'Underline (Ctrl+U)'} aria-label={lang === 'vi' ? 'Gạch chân' : 'Underline'}>
          <Underline size={15} />
        </button>

        <span className="mx-1 h-5 w-px bg-line hidden sm:inline-block" />

        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execFormat('insertUnorderedList')} disabled={preview}
          className={btnCls(active.ul)} title={lang === 'vi' ? 'Danh sách dấu chấm' : 'Bulleted list'} aria-label={lang === 'vi' ? 'Danh sách dấu chấm' : 'Bulleted list'}>
          <List size={15} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execFormat('insertOrderedList')} disabled={preview}
          className={btnCls(active.ol)} title={lang === 'vi' ? 'Danh sách đánh số' : 'Numbered list'} aria-label={lang === 'vi' ? 'Danh sách đánh số' : 'Numbered list'}>
          <ListOrdered size={15} />
        </button>

        <span className="mx-1 h-5 w-px bg-line hidden sm:inline-block" />

        <button type="button" onMouseDown={(e) => { e.preventDefault(); saveSelection(); }}
          onClick={() => setShowImg((v) => !v)} disabled={preview}
          className={btnCls(showImg) + ' !border-sage/60'} title={lang === 'vi' ? 'Chèn ảnh bằng đường dẫn URL' : 'Insert photo by URL'}>
          <ImagePlus size={15} /> <span className="hidden md:inline">{lang === 'vi' ? 'Chèn ảnh' : 'Image'}</span>
        </button>
        <button type="button" onMouseDown={(e) => { e.preventDefault(); saveSelection(); }}
          onClick={() => fileRef.current?.click()} disabled={preview}
          className={btnCls(false)} title={lang === 'vi' ? 'Tải ảnh từ máy lên' : 'Upload photo'}>
          <Upload size={15} /> <span className="hidden md:inline">{lang === 'vi' ? 'Tải ảnh' : 'Upload'}</span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => onUpload(e.target.files)} />

        <button type="button" onClick={() => setPreview((v) => !v)}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition-colors ${preview ? 'bg-primary text-white' : 'bg-sage/25 text-primaryDark hover:bg-sage/45'}`}>
          {preview ? <EyeOff size={14} /> : <Eye size={14} />}
          <span>{preview ? (lang === 'vi' ? 'Tiếp tục viết' : 'Back to edit') : (lang === 'vi' ? 'Xem trước' : 'Preview')}</span>
        </button>
      </div>

      {showImg && !preview && (
        <div className="mt-2 flex flex-col sm:flex-row gap-2 rounded-xl border border-sage/60 bg-beige2/70 p-3">
          <input value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} placeholder="https://… (URL ảnh)"
            className="flex-1 rounded-lg border border-line bg-white px-3 py-2 text-[13px] outline-none focus:border-primary" />
          <input value={imgCap} onChange={(e) => setImgCap(e.target.value)} placeholder={lang === 'vi' ? 'Chú thích ảnh (tuỳ chọn)' : 'Caption (optional)'}
            className="sm:w-[210px] rounded-lg border border-line bg-white px-3 py-2 text-[13px] outline-none focus:border-primary" />
          <button type="button" disabled={!safeImgUrl(imgUrl)}
            onClick={() => { insertImage(imgUrl.trim(), imgCap); setImgUrl(''); setImgCap(''); setShowImg(false); }}
            className="rounded-lg bg-primary text-white px-4 py-2 text-[12.5px] font-bold disabled:opacity-40 hover:bg-primaryDark transition-colors inline-flex items-center justify-center gap-1.5">
            <ImagePlus size={13} />{lang === 'vi' ? 'Chèn vào bài' : 'Insert'}
          </button>
          <button type="button" onClick={() => setShowImg(false)} aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
            className="rounded-lg border border-line bg-white px-2.5 text-meta hover:text-primaryDark"><X size={14} /></button>
        </div>
      )}

      {preview ? (
        <div className="mt-3 rounded-xl border border-sage/60 bg-beige/60 p-5 sm:p-6 max-h-[640px] overflow-y-auto">
          <Preview text={value} />
        </div>
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          data-ctd-wysiwyg="1"
          data-empty={isEmpty ? '1' : '0'}
          data-placeholder={placeholder || (lang === 'vi'
            ? 'Bắt đầu viết như trên Google Docs…\n\nBôi chọn chữ để Đậm, Nghiêng, Gạch chân, đổi Tiêu đề hoặc tạo danh sách trực tiếp trên thanh công cụ.'
            : 'Start writing like Google Docs…\n\nSelect text to apply Bold, Italic, Underline, Headings, or lists directly from the toolbar.')}
          onCompositionStart={() => { compositionRef.current = true; }}
          onCompositionEnd={() => {
            compositionRef.current = false;
            emitChange(true);
          }}
          onInput={() => {
            if (compositionRef.current) return;
            emitChange(true);
          }}
          onBlur={() => {
            compositionRef.current = false;
            emitChange(true);
          }}
          onPaste={handlePaste}
          onClick={handleEditorClick}
          onKeyDown={handleKeyDown}
          onKeyUp={refreshActiveFormats}
          onMouseUp={refreshActiveFormats}
          style={{ minHeight: `${minHeightPx}px` }}
          className="ctd-wysiwyg mt-3 w-full rounded-xl border border-line bg-white px-5 py-4 focus:border-primary focus:ring-2 focus:ring-sage/40 transition resize-y overflow-y-auto shadow-inner"
        />
      )}

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-meta">
        <span>
          {wordCount} {lang === 'vi' ? 'từ' : 'words'} ·{' '}
          {lang === 'vi' ? 'Ctrl+B Đậm · Ctrl+I Nghiêng · Ctrl+U Gạch chân · Ctrl+Z Hoàn tác' : 'Ctrl+B Bold · Ctrl+I Italic · Ctrl+U Underline · Ctrl+Z Undo'}
        </span>
        <span className="tabular">{value.length} {lang === 'vi' ? 'ký tự' : 'chars'}</span>
      </div>
      <ImageCropModal
        source={cropQueue ? cropQueue.files[cropQueue.index] : null}
        fileName={cropQueue?.files[cropQueue.index]?.name}
        initialPreset="original"
        queueInfo={cropQueue ? { current: cropQueue.index + 1, total: cropQueue.files.length } : undefined}
        onSkipAll={cropQueue && cropQueue.files.length > 1 ? handleCropSkipAll : undefined}
        onCancel={() => setCropQueue(null)}
        onConfirm={handleCropConfirm}
      />
    </div>
  );
}
