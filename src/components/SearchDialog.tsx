import { useEffect, useMemo, useRef, useState } from 'react';
import { allTopics } from '../data/curriculum';

interface Props {
  onNavigate: (idx: number) => void;
  onClose: () => void;
}

function snippet(text: string, query: string): string {
  const lower = text.toLowerCase();
  const at = lower.indexOf(query.toLowerCase());
  if (at < 0) return text.slice(0, 140);
  const start = Math.max(0, at - 50);
  return (start > 0 ? '…' : '') + text.slice(start, start + 150);
}

export function SearchDialog({ onNavigate, onClose }: Props) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 2) return [];
    const out: { idx: number; title: string; sec: string; snippet: string }[] = [];
    allTopics.forEach(({ section, topic }, idx) => {
      const haystack: string[] = [topic.title];
      topic.blocks.forEach((b) => {
        if (b.kind === 'prose') haystack.push(...b.text, b.title ?? '');
        if (b.kind === 'bullets') haystack.push(b.title ?? '', ...b.items);
        if (b.kind === 'table') haystack.push(b.title ?? '', ...b.headers, ...b.rows.flat());
        if (b.kind === 'callout') haystack.push(b.text);
        if (b.kind === 'pending') haystack.push(b.text);
        if (b.kind === 'notes') haystack.push(...b.text);
        if (b.kind === 'demo') {
          const d = b.demo;
          haystack.push(d.title, d.useCase, d.narration, ...d.steps, ...d.expected);
        }
      });
      const match = haystack.find((h) => h && h.toLowerCase().includes(query));
      if (match !== undefined) {
        out.push({
          idx,
          title: topic.title,
          sec: `Section ${section.number} · ${topic.timestamp ?? section.timeRange}`,
          snippet: snippet(match, query),
        });
      }
    });
    return out.slice(0, 20);
  }, [q]);

  useEffect(() => setSel(0), [q]);

  return (
    <div className="search-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-panel" role="dialog" aria-label="Search curriculum">
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search topics, prompts, demos… (Esc to close)"
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSel((s) => Math.min(results.length - 1, s + 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSel((s) => Math.max(0, s - 1));
            } else if (e.key === 'Enter' && results[sel]) {
              onNavigate(results[sel].idx);
            }
          }}
        />
        <div className="search-results">
          {q.trim().length >= 2 && results.length === 0 && (
            <div className="search-empty">No matches for “{q}”.</div>
          )}
          {results.map((r, i) => (
            <button
              key={r.idx}
              className={`search-item${i === sel ? ' sel' : ''}`}
              onClick={() => onNavigate(r.idx)}
              onMouseEnter={() => setSel(i)}
            >
              <div className="si-sec">{r.sec}</div>
              <div className="si-title">{r.title}</div>
              <div className="si-snippet">{r.snippet}</div>
            </button>
          ))}
          {q.trim().length < 2 && (
            <div className="search-empty">Type at least 2 characters to search the curriculum.</div>
          )}
        </div>
      </div>
    </div>
  );
}
