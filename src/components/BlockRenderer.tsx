import { useEffect, useRef, useState } from 'react';
import type { Block, DemoSpec, PromptDef } from '../data/types';
import { promptMap } from '../data/prompts';
import { Diagram } from './Diagrams';
import { Interactive } from './Interactive';
import { cleanAudienceText } from '../data/display';

interface Props {
  block: Block;
  copy: (text: string, id: string) => void;
  copiedId: string | null;
  audience?: boolean;
}

function ExpandableImage({ src, caption }: { src: string; caption: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <figure className="diagram image-figure">
    <button className="image-expand" type="button" onClick={() => dialog.current?.showModal()} aria-label={`Expand image: ${caption}`}>
      <img src={src} alt={caption} />
      <span>Expand image</span>
    </button>
    <figcaption className="diagram-caption">{caption}</figcaption>
    <dialog ref={dialog} className="image-dialog" aria-label={caption} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()}>Close image (Esc)</button>
      <img src={src} alt={caption} />
      <p>{caption}</p>
    </dialog>
  </figure>;
}

function DownloadLink({ label, path, copy }: { label: string; path: string; copy: (t: string, id: string) => void }) {
  const href = path.startsWith('http') ? path : `/${path.replace(/^\//, '')}`;
  const isExternal = path.startsWith('http');
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (isExternal) return;
    let cancelled = false;
    fetch(href, { method: 'HEAD' })
      .then((r) => {
        if (!cancelled && !r.ok) setMissing(true);
      })
      .catch(() => {
        if (!cancelled) setMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [href, isExternal]);

  if (missing) {
    return (
      <span
        className="dl-path"
        title="File not generated yet — see RESOURCE_MANIFEST.md"
        onClick={() => copy(path, `dl-${path}`)}
      >
        {label}: {path} (not yet generated — click to copy path)
      </span>
    );
  }

  return (
    <a className="dl-link" href={href} download={!isExternal} target={isExternal ? '_blank' : undefined} rel="noreferrer">
      ↓ {label}
    </a>
  );
}

function PromptCard({
  p,
  copy,
  copiedId,
  audience,
}: {
  p: PromptDef;
  copy: (t: string, id: string) => void;
  copiedId: string | null;
  audience?: boolean;
}) {
  const copied = copiedId === `prompt-${p.id}`;
  return (
    <div className="prompt-card">
      <div className="prompt-card-head">
        <div className="pc-title">
          {p.title}
          <span className="pc-purpose">
            {p.purpose} · {p.targetApp}
          </span>
        </div>
        <button className={`copy-btn${copied ? ' copied' : ''}`} onClick={() => copy(p.text, `prompt-${p.id}`)}>
          {copied ? 'Copied ✓' : 'Copy prompt'}
        </button>
      </div>
      <pre className="prompt-body">{p.text}</pre>
      <dl className="prompt-meta">
        <dt>Inputs</dt>
        <dd>{p.inputs.length ? p.inputs.join(' · ') : 'None'}</dd>
        <dt>Expected output</dt>
        <dd>{p.expected}</dd>
        <dt>Steps</dt>
        <dd>
          <ol>
              {p.steps.map((s, i) => (
                <li key={i}>{audience ? cleanAudienceText(s) : s}</li>
            ))}
          </ol>
        </dd>
        {p.references.length > 0 && (
          <>
            <dt>Official references</dt>
            <dd>
              <div className="ref-list">
                {p.references.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noreferrer">
                    {r.label} — {r.url}
                  </a>
                ))}
              </div>
            </dd>
          </>
        )}
        {!audience && <><dt>Backup</dt><dd>{p.backup}</dd></>}
      </dl>
    </div>
  );
}

function DemoBlock({
  d,
  copy,
  copiedId,
  audience,
}: {
  d: DemoSpec;
  copy: (t: string, id: string) => void;
  copiedId: string | null;
  audience?: boolean;
}) {
  const prompt = d.promptId ? promptMap[d.promptId] : undefined;
  const promptText = d.manualPrompt ?? prompt?.text ?? '';
  const copied = copiedId === `demo-${d.title}`;
  return (
    <div className="demo-block">
      <div className="demo-head">
        <h3>{d.title}</h3>
        {promptText && (
          <button
            className={`copy-btn${copied ? ' copied' : ''}`}
            onClick={() => copy(promptText, `demo-${d.title}`)}
          >
            {copied ? 'Copied ✓' : 'Copy prompt'}
          </button>
        )}
      </div>
      <div className="demo-body">
        <div className="demo-field">
          <div className="df-label">Business / professional use case</div>
          <p>{d.useCase}</p>
        </div>

        <div className="demo-field">
          <div className="df-label">Required inputs</div>
          {d.inputs.length ? (
            <ul>
              {d.inputs.map((i, idx) => (
                <li key={idx}>{i}</li>
              ))}
            </ul>
          ) : (
            <p>None</p>
          )}
        </div>

        {promptText && (
          <div className="demo-field">
            <div className="df-label">{d.manualPrompt ? 'Prompt (manual)' : 'Exact copyable prompt'}</div>
            <pre className="prompt-body" style={{ border: '1px solid var(--border)', borderRadius: 8, maxHeight: 260 }}>
              {promptText}
            </pre>
          </div>
        )}

        <div className="demo-field">
          <div className="df-label">Step-by-step execution</div>
          <ol>
            {d.steps.map((s, i) => (
              <li key={i}>{audience ? cleanAudienceText(s) : s}</li>
            ))}
          </ol>
        </div>

        <div className="demo-field">
          <div className="df-label">Expected output</div>
          <ul>
            {d.expected.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="demo-field">
          <div className="df-label">Verification steps</div>
          <ul>
            {d.verification.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        {!audience && <div className="demo-field">
          <div className="df-label">Presenter narration</div>
          <p>{d.narration}</p>
        </div>}

        {!audience && <div className="demo-field">
          <div className="df-label">Recording duration</div>
          <p>{d.duration}</p>
        </div>}

        {d.references.length > 0 && (
          <div className="demo-field">
            <div className="df-label">Official reference links</div>
            <div className="ref-list">
              {d.references.map((r) => (
                <a key={r.url} href={r.url} target="_blank" rel="noreferrer">
                  {r.label} — {r.url}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="demo-field">
          <div className="df-label">Downloadable resources</div>
          <div className="dl-row">
            {d.downloads.length ? (
              d.downloads.map((dl) => <DownloadLink key={dl.path} label={dl.label} path={dl.path} copy={copy} />)
            ) : (
              <span className="dl-path">No files required</span>
            )}
          </div>
        </div>

        {!audience && <div className="demo-field">
          <div className="df-label">Backup demonstration</div>
          <p>{d.backup}</p>
        </div>}
      </div>
    </div>
  );
}

export function BlockRenderer({ block, copy, copiedId, audience }: Props) {
  switch (block.kind) {
    case 'prose':
      return (
        <div className="block">
          {block.title && <h2 className="block-title">{block.title}</h2>}
          {block.text.map((t, i) => (
            <p key={i} className={i === 0 ? 'lead' : undefined}>
              {t}
            </p>
          ))}
        </div>
      );

    case 'bullets':
      return (
        <div className="block">
          {block.title && <h2 className="block-title">{block.title}</h2>}
          <ul className="bullets">
            {block.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </div>
      );

    case 'table':
      return (
        <div className="block">
          {block.title && <h2 className="block-title">{block.title}</h2>}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'callout':
      return <div className="callout">{block.text}</div>;

    case 'pending':
      return <div className="pending-box">{block.text}</div>;

    case 'prompt': {
      const p = promptMap[block.promptId];
      if (!p) return <div className="pending-box">PROMPT NOT FOUND: {block.promptId}</div>;
      return <PromptCard p={p} copy={copy} copiedId={copiedId} audience={audience} />;
    }

    case 'demo':
      return <DemoBlock d={block.demo} copy={copy} copiedId={copiedId} audience={audience} />;

    case 'diagram':
      return <Diagram name={block.name} caption={block.caption} />;

    case 'component':
      return <Interactive name={block.name} props={block.props} />;

    case 'image':
      return <ExpandableImage src={block.src} caption={block.caption} />;

    case 'notes':
      return null;

    default:
      return null;
  }
}
