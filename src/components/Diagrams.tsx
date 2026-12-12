import { useEffect, useState } from 'react';
import mermaid from 'mermaid';

interface Props {
  name: string;
  caption?: string;
}

const MERMAID: Record<string, { title: string; code: string }> = {
  codexWorkflow: {
    title: 'Delegated workflow — Codex professional pattern',
    code: `flowchart LR
  G[Goal in one paragraph] --> P[Agent builds a plan]
  P --> R[Read authorised files]
  R --> A[Analyse data]
  A --> D[Generate deliverables]
  D --> V{Verify outputs}
  V -->|evidence good| H[Human review]
  V -->|gaps found| P
  H --> S[Ship or revise]`,
  },
  featureLoop: {
    title: 'AI-assisted feature loop',
    code: `flowchart LR
  N[Requirement] --> PL[Plan with agent]
  PL --> IM[Implement scoped edits]
  IM --> T[Run test suite]
  T -->|fail| IM
  T -->|pass| DF[Review the diff]
  DF -->|approve| MG[Merge]
  DF -->|reject| PL`,
  },
};

function MermaidFigure({ name, caption }: Props) {
  const entry = MERMAID[name];
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!entry) return;
    let alive = true;
    const id = `mmd-${name}-${Math.random().toString(36).slice(2, 8)}`;
    mermaid.initialize({
      startOnLoad: false,
      theme: 'neutral',
      themeVariables: {
        fontFamily: 'Inter, Segoe UI, sans-serif',
        primaryColor: '#F3E7E1',
        primaryTextColor: '#242424',
        primaryBorderColor: '#B56E50',
        lineColor: '#666666',
        secondaryColor: '#EFEEE9',
      },
    });
    mermaid
      .render(id, entry.code)
      .then(({ svg: out }) => {
        if (alive) setSvg(out);
      })
      .catch((e: unknown) => {
        if (alive) setError(String(e));
      });
    return () => {
      alive = false;
    };
  }, [name, entry]);

  return (
    <figure className="diagram">
      <div style={{ fontWeight: 700, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 15, marginBottom: 8 }}>
        {entry?.title ?? name}
      </div>
      {svg && <div dangerouslySetInnerHTML={{ __html: svg }} style={{ display: 'flex', justifyContent: 'center' }} />}
      {error && <div className="diagram-caption">Mermaid render failed: {error}</div>}
      {!svg && !error && <div className="diagram-caption">Rendering diagram…</div>}
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

const BOX = { w: 148, h: 54 };
const STROKE = '#D8D7D2';
const ACCENT = '#B56E50';
const TEXT = '#242424';
const SUB = '#666666';

function Box({
  x,
  y,
  label,
  sub,
  accent = false,
  w = BOX.w,
  h = BOX.h,
}: {
  x: number;
  y: number;
  label: string;
  sub?: string;
  accent?: boolean;
  w?: number;
  h?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={accent ? '#F3E7E1' : '#FFFFFF'}
        stroke={accent ? ACCENT : STROKE}
        strokeWidth={accent ? 2 : 1.5}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 5}
        textAnchor="middle"
        fontSize={13}
        fontWeight={600}
        fill={TEXT}
        fontFamily="Inter, Segoe UI, sans-serif"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 15}
          textAnchor="middle"
          fontSize={10.5}
          fill={SUB}
          fontFamily="Inter, Segoe UI, sans-serif"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 9;
  const a1x = x2 - len * Math.cos(angle - 0.45);
  const a1y = y2 - len * Math.sin(angle - 0.45);
  const a2x = x2 - len * Math.cos(angle + 0.45);
  const a2y = y2 - len * Math.sin(angle + 0.45);
  return (
    <g stroke={SUB} strokeWidth={1.6} fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d={`M ${x2} ${y2} L ${a1x} ${a1y} M ${x2} ${y2} L ${a2x} ${a2y}`} />
    </g>
  );
}

function Chain({ steps, y = 40 }: { steps: { label: string; sub?: string; accent?: boolean }[]; y?: number }) {
  const gap = 36;
  const total = steps.length * BOX.w + (steps.length - 1) * gap;
  const startX = Math.max(10, (860 - total) / 2);
  return (
    <g>
      {steps.map((s, i) => {
        const x = startX + i * (BOX.w + gap);
        return (
          <g key={i}>
            <Box x={x} y={y} label={s.label} sub={s.sub} accent={s.accent} />
            {i < steps.length - 1 && <Arrow x1={x + BOX.w} y1={y + BOX.h / 2} x2={x + BOX.w + gap} y2={y + BOX.h / 2} />}
          </g>
        );
      })}
    </g>
  );
}

function Chain2({ top, bottom, y = 30 }: { top: { label: string; sub?: string }[]; bottom: { label: string; sub?: string }[]; y?: number }) {
  const gap = 36;
  const total = top.length * BOX.w + (top.length - 1) * gap;
  const startX = Math.max(10, (860 - total) / 2);
  return (
    <g>
      {top.map((s, i) => {
        const x = startX + i * (BOX.w + gap);
        return (
          <g key={`t${i}`}>
            <Box x={x} y={y} label={s.label} sub={s.sub} />
            {i < top.length - 1 && <Arrow x1={x + BOX.w} y1={y + BOX.h / 2} x2={x + BOX.w + gap} y2={y + BOX.h / 2} />}
          </g>
        );
      })}
      <Arrow x1={startX + BOX.w / 2} y1={y + BOX.h} x2={startX + BOX.w / 2} y2={y + BOX.h + 30} />
      {bottom.map((s, i) => {
        const x = startX + i * (BOX.w + gap);
        const yy = y + BOX.h + 34;
        return (
          <g key={`b${i}`}>
            <Box x={x} y={yy} label={s.label} sub={s.sub} accent />
            {i < bottom.length - 1 && <Arrow x1={x + BOX.w} y1={yy + BOX.h / 2} x2={x + BOX.w + gap} y2={yy + BOX.h / 2} />}
          </g>
        );
      })}
    </g>
  );
}

const DIAGRAMS: Record<string, { title: string; height: number; render: () => JSX.Element }> = {
  llmPipeline: {
    title: 'How an LLM works',
    height: 200,
    render: () => (
      <Chain
        y={50}
        steps={[
          { label: 'Input text', sub: 'prompt + context' },
          { label: 'Tokenisation', sub: 'text → token IDs' },
          { label: 'Transformer layers', sub: 'attention + weights', accent: true },
          { label: 'Next-token probabilities', sub: 'distribution' },
          { label: 'Generated text', sub: 'repeat until done' },
        ]}
      />
    ),
  },
  openVsClosed: {
    title: 'Closed-weight vs open-weight',
    height: 300,
    render: () => (
      <g>
        <text x={220} y={34} textAnchor="middle" fontSize={14} fontWeight={700} fill={TEXT} fontFamily="Inter, sans-serif">
          Closed-weight
        </text>
        <text x={640} y={34} textAnchor="middle" fontSize={14} fontWeight={700} fill={TEXT} fontFamily="Inter, sans-serif">
          Open-weight
        </text>
        {[
          ['Hosted app / API', 'Download weights'],
          ['Provider-managed infra', 'Self-host or managed'],
          ['Subscription or token cost', 'Hardware + electricity'],
          ['Internet required', 'Runs offline after setup'],
        ].map(([l, r], i) => (
          <g key={i}>
            <Box x={140} y={54 + i * 58} label={l} w={170} h={44} />
            <Box x={560} y={54 + i * 58} label={r} w={170} h={44} accent />
          </g>
        ))}
        <text x={430} y={175} textAnchor="middle" fontSize={22} fill={SUB} fontFamily="Georgia, serif">
          vs
        </text>
      </g>
    ),
  },
  modelWeights: {
    title: 'Model weights — conceptual neural network',
    height: 230,
    render: () => {
      const layers = [
        { x: 80, n: 4 },
        { x: 330, n: 5 },
        { x: 580, n: 4 },
      ];
      const pos = (l: number, i: number) => ({
        x: layers[l].x,
        y: 115 - (layers[l].n - 1) * 26 + i * 52,
      });
      return (
        <g>
          {layers.slice(0, -1).map((_, li) =>
            Array.from({ length: layers[li].n }).flatMap((_, i) =>
              Array.from({ length: layers[li + 1].n }).map((__, j) => {
                const a = pos(li, i);
                const b = pos(li + 1, j);
                return <line key={`${li}-${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#D8D7D2" strokeWidth={1} />;
              }),
            ),
          )}
          {layers.map((layer, li) =>
            Array.from({ length: layer.n }).map((_, i) => {
              const p = pos(li, i);
              return <circle key={`${li}-${i}`} cx={p.x} cy={p.y} r={13} fill={li === 1 ? '#F3E7E1' : '#FFFFFF'} stroke={li === 1 ? ACCENT : SUB} strokeWidth={1.6} />;
            }),
          )}
          {['Input', 'Hidden layers (weights learned)', 'Output'].map((t, i) => (
            <text key={i} x={layers[i].x} y={210} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
              {t}
            </text>
          ))}
          <text x={430} y={30} textAnchor="middle" fontSize={13} fontWeight={600} fill={TEXT} fontFamily="Inter, sans-serif">
            Every connection carries a numeric weight — adjusted during training
          </text>
        </g>
      );
    },
  },
  modelRouter: {
    title: 'Model routing',
    height: 220,
    render: () => (
      <g>
        <Box x={30} y={75} label="Incoming task" w={150} accent />
        <Arrow x1={180} y1={102} x2={250} y2={102} />
        <Box x={250} y={75} label="Model router" sub="cost · latency · accuracy" w={160} />
        <Arrow x1={410} y1={102} x2={470} y2={60} />
        <Arrow x1={410} y1={102} x2={470} y2={102} />
        <Arrow x1={410} y1={102} x2={470} y2={144} />
        <Box x={470} y={33} label="Lightweight model" sub="fast · cheap" w={170} h={46} />
        <Box x={470} y={79} label="General model" sub="everyday tasks" w={170} h={46} />
        <Box x={470} y={125} label="Reasoning model" sub="complex analysis" w={170} h={46} accent />
        <Arrow x1={640} y1={56} x2={700} y2={85} />
        <Arrow x1={640} y1={102} x2={700} y2={102} />
        <Arrow x1={640} y1={148} x2={700} y2={119} />
        <Box x={700} y={75} label="Result" w={130} accent />
      </g>
    ),
  },
  modelFamilies: {
    title: 'Modern AI model families',
    height: 250,
    render: () => {
      const families = [
        ['GPT', 'OpenAI'],
        ['Claude', 'Anthropic'],
        ['Gemini', 'Google'],
        ['Grok', 'xAI'],
        ['DeepSeek', 'DeepSeek'],
        ['Qwen', 'Alibaba'],
        ['Llama', 'Meta'],
      ];
      return (
        <g>
          {families.map(([name, org], i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            return <Box key={name} x={30 + col * 210} y={40 + row * 90} label={name} sub={org} w={170} h={58} accent={i < 3} />;
          })}
          <text x={430} y={235} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
            Each family offers different capabilities, pricing and deployment options — select by task, not by size.
          </text>
        </g>
      );
    },
  },
  claudeDesktop: {
    title: 'Claude Desktop: projects, tools and reusable workflows',
    height: 300,
    render: () => (
      <g>
        <Box x={340} y={110} label="Claude Desktop" accent w={180} h={60} />
        {[
          { x: 40, y: 30, label: 'Projects', sub: 'persistent context' },
          { x: 40, y: 210, label: 'Connectors', sub: 'Drive · Slack · GitHub' },
          { x: 640, y: 30, label: 'Skills', sub: 'reusable procedures' },
          { x: 640, y: 210, label: 'Artifacts', sub: 'docs · sheets · apps' },
        ].map((s) => (
          <g key={s.label}>
            <Box x={s.x} y={s.y} label={s.label} sub={s.sub} w={180} h={54} />
            <Arrow
              x1={s.x < 300 ? s.x + 180 : s.x}
              y1={s.y + 27}
              x2={s.x < 300 ? 340 : 520}
              y2={s.y < 110 ? 130 : 150}
            />
          </g>
        ))}
        <text x={430} y={290} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          One workspace · reusable instructions · controlled access to files and applications
        </text>
      </g>
    ),
  },
  mcpConnectors: {
    title: 'Connector / MCP layer',
    height: 210,
    render: () => (
      <Chain2
        y={55}
        top={[
          { label: 'Claude / agent', sub: 'goal + prompt' },
          { label: 'MCP client', sub: 'discovers tools' },
          { label: 'MCP server', sub: 'exposes capabilities' },
          { label: 'External system', sub: 'Drive · GitHub · DB' },
        ]}
        bottom={[{ label: 'Read: retrieve information', sub: 'summarise · search · fetch' }, { label: 'Act: with human approval', sub: 'create · update · send' }]}
      />
    ),
  },
  agentLoop: {
    title: 'Objective → plan → execute → verify',
    height: 210,
    render: () => (
      <g>
        <Chain
          y={55}
          steps={[
            { label: 'Objective', sub: 'what success means' },
            { label: 'Plan', sub: 'agent proposes steps' },
            { label: 'Execute', sub: 'edits · commands' },
            { label: 'Verify', sub: 'tests · evidence', accent: true },
          ]}
        />
        <path d="M 760 82 C 830 82, 830 40, 430 40 C 120 40, 60 55, 80 55" fill="none" stroke={ACCENT} strokeWidth={1.6} strokeDasharray="5 4" />
        <text x={430} y={30} textAnchor="middle" fontSize={12} fill={ACCENT} fontFamily="Inter, sans-serif">
          re-plan if verification fails
        </text>
        <text x={430} y={165} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          Human approves every meaningful step — autonomy with oversight.
        </text>
      </g>
    ),
  },
  hooksLifecycle: {
    title: 'Hooks lifecycle — deterministic automation around the agent',
    height: 230,
    render: () => (
      <Chain2
        y={55}
        top={[
          { label: 'Agent wants to act', sub: 'tool call / edit' },
          { label: 'PreToolUse hook', sub: 'block or allow' },
          { label: 'Tool executes', sub: 'real side effect' },
          { label: 'PostToolUse hook', sub: 'lint · format · test' },
        ]}
        bottom={[
          { label: 'Blocked → reason returned to agent', sub: 'e.g. path outside project' },
          { label: 'Failed check → agent must fix', sub: 'ruff / pytest must be green' },
        ]}
      />
    ),
  },
  subagents: {
    title: 'Subagents — isolated workers, clean main context',
    height: 240,
    render: () => (
      <g>
        <Box x={40} y={95} label="Main agent" sub="keeps the goal" w={160} h={58} accent />
        <Arrow x1={200} y1={115} x2={268} y2={65} />
        <Arrow x1={200} y1={124} x2={268} y2={165} />
        <Box x={268} y={38} label="Security reviewer" sub="own tools · own context" w={190} h={54} />
        <Box x={268} y={138} label="Researcher" sub="large files · web" w={190} h={54} />
        <Arrow x1={458} y1={65} x2={526} y2={105} />
        <Arrow x1={458} y1={165} x2={526} y2={128} />
        <Box x={526} y={88} label="Summary returned" sub="only findings come back" w={190} h={54} accent />
        <Arrow x1={716} y1={115} x2={776} y2={115} />
        <Box x={776} y={95} label="Main continues" w={70} h={58} />
        <text x={430} y={225} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          The main session never absorbs the researcher's 200k tokens — only its conclusion.
        </text>
      </g>
    ),
  },
  ideVsAgentic: {
    title: 'IDE with chat vs agentic development environment',
    height: 250,
    render: () => (
      <g>
        <text x={220} y={34} textAnchor="middle" fontSize={14} fontWeight={700} fill={TEXT} fontFamily="Inter, sans-serif">
          IDE + chat
        </text>
        <text x={640} y={34} textAnchor="middle" fontSize={14} fontWeight={700} fill={TEXT} fontFamily="Inter, sans-serif">
          Agentic environment
        </text>
        {[
          ['You copy code into chat', 'Agent reads the repository'],
          ['You paste the answer back', 'Agent plans, edits, runs'],
          ['You run tests yourself', 'Agent runs tests, shows output'],
          ['You judge the result', 'Agent verifies, you review the diff'],
        ].map(([l, r], i) => (
          <g key={i}>
            <Box x={120} y={54 + i * 58} label={l} w={200} h={44} />
            <Box x={540} y={54 + i * 58} label={r} w={230} h={44} accent />
          </g>
        ))}
        <text x={430} y={240} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          Same model, different contract: you stop being the transport layer.
        </text>
      </g>
    ),
  },
  wireframeWorkflow: {
    title: 'Wireframe → critique → refine loop',
    height: 210,
    render: () => (
      <g>
        <Chain
          y={55}
          steps={[
            { label: 'Requirement', sub: 'one clear paragraph' },
            { label: 'Wireframe', sub: 'clickable HTML' },
            { label: 'Role critique', sub: 'senior UX reviewer' },
            { label: 'Refine', sub: 'one axis at a time', accent: true },
          ]}
        />
        <path d="M 760 82 C 830 82, 830 40, 430 40 C 120 40, 60 55, 80 55" fill="none" stroke={ACCENT} strokeWidth={1.6} strokeDasharray="5 4" />
        <text x={430} y={175} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          Design judgement stays human — the loop just removes the waiting.
        </text>
      </g>
    ),
  },
  vibeCoding: {
    title: 'Vibe coding — steer by outcome, review the running app',
    height: 220,
    render: () => (
      <g>
        <Chain
          y={45}
          steps={[
            { label: 'Describe product', sub: 'who + what + constraints' },
            { label: 'First build', sub: 'full-stack app' },
            { label: 'Click through', sub: 'review live UI', accent: true },
            { label: 'Targeted edits', sub: 'one change per prompt' },
            { label: 'Export', sub: 'GitHub — you own it' },
          ]}
        />
        <text x={430} y={150} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          Verify data, permissions and accessibility on the running app — not from the code.
        </text>
      </g>
    ),
  },
  secondBrain: {
    title: 'Second brain — capture, structure, retrieve',
    height: 210,
    render: () => (
      <Chain2
        y={50}
        top={[
          { label: 'Capture', sub: 'meetings · ideas · prompts' },
          { label: 'Structure', sub: 'templates · tags' },
          { label: 'Store', sub: 'notes / knowledge base' },
          { label: 'Retrieve', sub: 'search when needed' },
        ]}
        bottom={[{ label: 'Weekly review keeps it honest — stale notes get archived', sub: 'routine, not magic' }]}
      />
    ),
  },
  leadResearchFlow: {
    title: 'Lead research agent flow',
    height: 240,
    render: () => (
      <g>
        <Chain
          y={40}
          steps={[
            { label: 'Brief', sub: 'ICP + region' },
            { label: 'Search', sub: 'find candidates' },
            { label: 'Verify', sub: '2+ sources each', accent: true },
            { label: 'Score', sub: 'fit ranking' },
            { label: 'Deliver', sub: 'table + CSV' },
          ]}
        />
        <Chain y={130} steps={[{ label: 'Human checks sources', sub: 'before any outreach' }, { label: 'Approve', sub: 'you decide who gets contacted' }]} />
        <text x={430} y={225} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          Verification and outreach approval never leave the human.
        </text>
      </g>
    ),
  },
  agentAnatomy: {
    title: 'Anatomy of an AI agent',
    height: 270,
    render: () => (
      <g>
        <Box x={350} y={105} label="LLM brain" sub="plans next action" accent w={170} h={60} />
        {[
          { x: 40, y: 30, label: 'Goal', sub: 'the outcome' },
          { x: 640, y: 30, label: 'Tools', sub: 'search · code · APIs' },
          { x: 40, y: 190, label: 'Memory', sub: 'context + state' },
          { x: 640, y: 190, label: 'Oversight', sub: 'approval gates' },
        ].map((s) => (
          <g key={s.label}>
            <Box x={s.x} y={s.y} label={s.label} sub={s.sub} w={180} h={54} />
            <Arrow
              x1={s.x < 300 ? s.x + 180 : s.x}
              y1={s.y + 27}
              x2={s.x < 300 ? 350 : 520}
              y2={s.y < 100 ? 125 : 145}
            />
          </g>
        ))}
        <text x={430} y={255} textAnchor="middle" fontSize={12} fill={SUB} fontFamily="Inter, sans-serif">
          An agent acts until the goal is met or a human stops it — a chatbot only answers.
        </text>
      </g>
    ),
  },
};

export function Diagram({ name, caption }: Props) {
  if (name in MERMAID) {
    return <MermaidFigure name={name} caption={caption} />;
  }
  const d = DIAGRAMS[name];
  if (!d) {
    return (
      <div className="diagram">
        <div className="diagram-caption">Diagram “{name}” not available.</div>
      </div>
    );
  }
  return (
    <figure className="diagram">
      <svg viewBox={`0 0 860 ${d.height}`} role="img" aria-label={d.title} width="100%">
        <text x={430} y={20} textAnchor="middle" fontSize={15} fontWeight={700} fill={TEXT} fontFamily="Georgia, serif">
          {d.title}
        </text>
        {d.render()}
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}
