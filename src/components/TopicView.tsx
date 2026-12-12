import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { Block, DemoSpec, Section, Topic } from '../data/types';
import { promptMap } from '../data/prompts';
import { BlockRenderer } from './BlockRenderer';
import { InstructorNotes } from './InstructorNotes';
import { audienceBlocks, cleanAudienceText, sectionTitle, topicTitle } from '../data/display';

interface Props {
  section: Section;
  topic: Topic;
  copy: (text: string, id: string) => void;
  copiedId: string | null;
  present: boolean;
  recording: boolean;
}

type Tab = 'content' | 'reference' | 'prompts' | 'notes';
type Frame = { block: Block; image?: Extract<Block, { kind: 'image' }> } | { demo: DemoSpec; steps: string[]; downloads: DemoSpec['downloads']; checks?: string[] };

function teachingFrames(blocks: Block[]): Frame[] {
  const frames: Frame[] = [];
  function pages<T>(items: T[]): T[][] {
    const count = Math.ceil(items.length / 3);
    const result: T[][] = [];
    let offset = 0;
    for (let page = 0; page < count; page++) {
      const size = Math.ceil((items.length - offset) / (count - page));
      result.push(items.slice(offset, offset + size));
      offset += size;
    }
    return result;
  }
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    const next = blocks[index + 1];
    if (block.kind === 'prose' && next?.kind === 'image') {
      frames.push({ block, image: next });
      index++;
      continue;
    }
    if (block.kind === 'table') {
      for (const rows of pages(block.rows)) frames.push({ block: { ...block, rows } });
    } else if (block.kind === 'bullets') {
      for (const items of pages(block.items)) frames.push({ block: { ...block, items } });
    } else if (block.kind === 'demo') {
      const pages = Math.max(1, Math.ceil(block.demo.steps.length / 3), Math.ceil(block.demo.downloads.length / 3));
      for (let i = 0; i < pages; i++) frames.push({ demo: block.demo, steps: block.demo.steps.slice(i * 3, i * 3 + 3), downloads: block.demo.downloads.slice(i * 3, i * 3 + 3) });
      const checks = [...block.demo.expected.map((item) => `Expected: ${item}`), ...block.demo.verification.map((item) => `Verify: ${item}`)];
      for (let i = 0; i < checks.length; i += 3) frames.push({ demo: block.demo, steps: [], downloads: [], checks: checks.slice(i, i + 3) });
    } else if (['prose', 'callout', 'image', 'diagram', 'component', 'prompt'].includes(block.kind)) frames.push({ block });
  }
  return frames;
}

export function TopicView({ section, topic, copy, copiedId, present, recording }: Props) {
  const [tab, setTab] = useState<Tab>('content');
  const [frame, setFrame] = useState(0);
  useEffect(() => setTab('content'), [topic.id]);
  useEffect(() => setFrame(0), [topic.id]);
  useEffect(() => { if (present) setTab('content'); }, [present]);
  useEffect(() => { if (recording && tab === 'notes') setTab('content'); }, [recording, tab]);
  useLayoutEffect(() => { if (present) document.querySelector('.content')?.scrollTo({ top: 0, behavior: 'instant' }); }, [frame, present]);

  const promptIds = useMemo(() => {
    const ids: string[] = [];
    topic.blocks.forEach((b) => {
      if (b.kind === 'prompt') ids.push(b.promptId);
      if (b.kind === 'demo' && b.demo.promptId) ids.push(b.demo.promptId);
    });
    return [...new Set(ids)];
  }, [topic]);

  const contentBlocks = audienceBlocks(topic.blocks);
  const summary = contentBlocks.find((b) => b.kind === 'prose' || b.kind === 'bullets' || b.kind === 'table');
  const visual = contentBlocks.find((b) => b.kind === 'diagram' || b.kind === 'image');
  const demonstrations = contentBlocks.filter((b) => b.kind === 'demo' || b.kind === 'prompt');
  const frames = teachingFrames(contentBlocks);

  useEffect(() => {
    if (!present) return;
    const navigateFrame = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
      if ((event.key === 'ArrowRight' || event.key === 'PageDown') && frame < frames.length - 1) {
        event.preventDefault(); event.stopImmediatePropagation(); setFrame(frame + 1);
      } else if ((event.key === 'ArrowLeft' || event.key === 'PageUp') && frame > 0) {
        event.preventDefault(); event.stopImmediatePropagation(); setFrame(frame - 1);
      }
    };
    window.addEventListener('keydown', navigateFrame, true);
    return () => window.removeEventListener('keydown', navigateFrame, true);
  }, [present, frame, frames.length]);

  return (
    <article>
      <header className="topic-header">
        <div className="eyebrow">
          Section {section.number} · {sectionTitle(section)}
        </div>
        <h1>{topicTitle(topic)}</h1>
        <div className="meta">
          {topic.timestamp ?? section.timeRange}
          {topic.duration ? ` · ${topic.duration}` : ''}
        </div>
        <nav className="tabs" aria-label="Topic views">
          <button className={`tab${tab === 'content' ? ' active' : ''}`} onClick={() => setTab('content')}>
            Presentation
          </button>
          <button className={`tab${tab === 'reference' ? ' active' : ''}`} onClick={() => setTab('reference')}>Extended Reference</button>
          <button
            className={`tab${tab === 'prompts' ? ' active' : ''}`}
            onClick={() => setTab('prompts')}
            disabled={promptIds.length === 0}
          >
            Prompts ({promptIds.length})
          </button>
          {!recording && <button
            className={`tab${tab === 'notes' ? ' active' : ''}`}
            onClick={() => setTab('notes')}
          >
            Instructor notes
          </button>}
        </nav>
      </header>

      {present && tab === 'content' && frames.length > 0 && <>
        <div className="teaching-frame">{(() => {
          const current = frames[Math.min(frame, frames.length - 1)];
          if ('block' in current) return current.image
            ? <div className="presentation-pair"><BlockRenderer block={current.block} copy={copy} copiedId={copiedId} audience /><BlockRenderer block={current.image} copy={copy} copiedId={copiedId} audience /></div>
            : <BlockRenderer block={current.block} copy={copy} copiedId={copiedId} audience />;
          const prompt = current.demo.promptId ? promptMap[current.demo.promptId] : undefined;
          const text = current.demo.manualPrompt ?? prompt?.text;
          return <section className="presentation-demo">
            <h2 className="block-title">{current.demo.title}</h2>
            <p>{current.demo.useCase}</p>
            {prompt && <p><strong>AI tool:</strong> {prompt.targetApp}</p>}
            {current.steps.length > 0 && <ol>{current.steps.map((step) => <li key={step}>{cleanAudienceText(step)}</li>)}</ol>}
            {current.checks && <ul>{current.checks.map((item) => <li key={item}>{item}</li>)}</ul>}
            {text && <button type="button" className="copy-btn" onClick={() => copy(text, `demo-${current.demo.title}`)}>{copiedId === `demo-${current.demo.title}` ? 'Copied ✓' : 'Copy prompt'}</button>}
            {current.downloads.length > 0 && <div className="dl-row">{current.downloads.map((file) => <a className="dl-link" key={file.path} href={file.path.startsWith('http') ? file.path : `/${file.path.replace(/^\//, '')}`} download={!file.path.startsWith('http')} target={file.path.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{file.label}</a>)}</div>}
          </section>;
        })()}</div>
        <div className="frame-controls" aria-label="Teaching frames">
          <button type="button" disabled={frame === 0} onClick={() => setFrame(frame - 1)}>Previous frame</button>
          <span>Frame {frame + 1} / {frames.length}</span>
          <button type="button" disabled={frame >= frames.length - 1} onClick={() => setFrame(frame + 1)}>Next frame</button>
        </div>
      </>}
      {!present && tab === 'content' && <>
        <div className="presentation-overview">
          <div>{summary && <BlockRenderer block={summary.kind === 'prose' ? { ...summary, text: summary.text.slice(0, 2) } : summary} copy={copy} copiedId={copiedId} />}</div>
          {visual && <BlockRenderer block={visual} copy={copy} copiedId={copiedId} />}
        </div>
        <div className="instructor-workflows">{demonstrations.map((block, i) => <BlockRenderer key={i} block={block} copy={copy} copiedId={copiedId} audience />)}</div>
      </>}
      {tab === 'reference' && contentBlocks.map((block, i) => <BlockRenderer key={i} block={block} copy={copy} copiedId={copiedId} audience />)}

      {tab === 'prompts' &&
        promptIds.map((id) => {
          const p = promptMap[id];
          if (!p) return <div key={id} className="pending-box">PROMPT NOT FOUND: {id}</div>;
          return <BlockRenderer key={id} block={{ kind: 'prompt', promptId: id }} copy={copy} copiedId={copiedId} audience />;
        })}

      {tab === 'notes' && !recording && <InstructorNotes key={`${section.id}/${topic.id}`} section={section} topic={topic} />}
    </article>
  );
}
