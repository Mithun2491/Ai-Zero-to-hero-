import { useEffect, useRef, useState } from 'react';
import type { Section, Topic } from '../data/types';

type Note = { instructor: string; personal: string };
type NoteMap = Record<string, Note>;
const KEY = 'ai-masterclass.notes.v1';
function readNotes(): NoteMap {
  try { const value = JSON.parse(localStorage.getItem(KEY) ?? '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; } catch { return {}; }
}
function writeNotes(value: NoteMap) { localStorage.setItem(KEY, JSON.stringify(value)); }
export function InstructorNotes({ section, topic }: { section: Section; topic: Topic }) {
  const id = `${section.id}/${topic.id}`;
  const defaults = topic.blocks.filter(b => b.kind === 'notes').flatMap(b => b.kind === 'notes' ? b.text : []).join('\n\n');
  const initial = () => readNotes()[id] ?? { instructor: defaults, personal: '' };
  const [value, setValue] = useState<Note>(initial);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');
  const original = useRef<Note>(value);
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => { setValue(initial()); setEditing(false); setMessage(''); }, [id]);
  function persist(note: Note) {
    try { const all = readNotes(); all[id] = note; writeNotes(all); setValue(note); setMessage('Saved'); }
    catch { setMessage('Unable to save notes in this browser'); }
  }
  function exportNotes() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, notes: readNotes() }, null, 2)], {type:'application/json'}));
    const a = document.createElement('a'); a.href = url; a.download = 'masterclass-notes.json'; a.click(); URL.revokeObjectURL(url);
  }
  async function importNotes(f: File) {
    try {
      const parsed: unknown = JSON.parse(await f.text());
      if (!parsed || typeof parsed !== 'object' || !('notes' in parsed) || !('version' in parsed) || parsed.version !== 1 || !parsed.notes || typeof parsed.notes !== 'object' || Array.isArray(parsed.notes)) throw new Error();
      const incoming = parsed.notes as Record<string, unknown>; const merged = readNotes(); let added = 0; let skipped = 0;
      for (const [key, entry] of Object.entries(incoming)) {
        if (!/^sec-\d+\/s\d+-[a-z0-9-]+$/.test(key) || !entry || typeof entry !== 'object' || !('instructor' in entry) || !('personal' in entry) || typeof entry.instructor !== 'string' || typeof entry.personal !== 'string') throw new Error();
        if (Object.prototype.hasOwnProperty.call(merged,key)) { skipped++; continue; }
        merged[key] = {instructor:entry.instructor, personal:entry.personal}; added++;
      }
      writeNotes(merged); setValue(merged[id] ?? {instructor:defaults,personal:''}); setEditing(false); setMessage(`Imported ${added}; kept ${skipped} existing`);
    } catch { setMessage('Import failed: choose a valid notes backup'); }
  }
  return <section className="notes in-topic" aria-label="Instructor notes">
    <h4>Instructor notes</h4>
    {editing ? <>
      <label>Instructor notes<textarea aria-label="Instructor notes" value={value.instructor} onChange={e => persist({...value,instructor:e.target.value})} rows={7} /></label>
      <label>Personal notes<textarea aria-label="Personal notes" value={value.personal} onChange={e => persist({...value,personal:e.target.value})} rows={5} /></label>
      <div className="notes-actions"><button type="button" onClick={() => {persist(value); setEditing(false);}}>Save</button><button type="button" onClick={() => {persist(original.current); setEditing(false);}}>Cancel</button></div>
    </> : <><p className="notes-text">{value.instructor || 'No instructor notes yet.'}</p>{value.personal && <><h4>Personal notes</h4><p className="notes-text">{value.personal}</p></>}<button type="button" onClick={() => {original.current = value; setEditing(true);}}>Edit</button></>}
    <div className="notes-actions"><button type="button" onClick={exportNotes}>Export notes</button><button type="button" onClick={() => file.current?.click()}>Import notes</button><input ref={file} type="file" accept="application/json,.json" hidden onChange={e => { const f=e.target.files?.[0]; if(f) void importNotes(f); e.target.value=''; }} /><span role="status">{message}</span></div>
  </section>;
}
