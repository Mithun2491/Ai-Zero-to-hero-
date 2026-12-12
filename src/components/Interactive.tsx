import { useEffect, useMemo, useState } from 'react';

interface Props {
  name: string;
  props?: Record<string, unknown>;
}

/* ---------------- Tokenisation (real BPE tokenizer, lazily loaded) ---------------- */

type Encoder = { encode: (t: string) => number[]; decode: (ids: number[]) => string };

function approxTokens(text: string): number[] {
  const matches = text.match(/\w+|[^\w\s]/g) ?? [];
  return matches.map((_, i) => i);
}

function Tokenisation() {
  const [text, setText] = useState('Hello world! Artificial intelligence is transforming professional work.');
  const [enc, setEnc] = useState<Encoder | null>(null);
  const [engine, setEngine] = useState<'loading' | 'real' | 'approx'>('loading');

  useEffect(() => {
    let alive = true;
    import('js-tiktoken')
      .then((mod) => {
        if (!alive) return;
        setEnc(mod.getEncoding('o200k_base') as unknown as Encoder);
        setEngine('real');
      })
      .catch(() => {
        if (!alive) return;
        setEngine('approx');
      });
    return () => {
      alive = false;
    };
  }, []);

  const ids = useMemo(() => (enc ? enc.encode(text) : approxTokens(text)), [enc, text]);

  const tokenStrings = useMemo(() => {
    if (engine !== 'real' || !enc) return [];
    try {
      return ids.map((id) => enc.decode([id]));
    } catch {
      return [];
    }
  }, [ids, enc, engine]);

  return (
    <div className="interactive">
      <h3>Tokenisation demo {engine === 'real' ? '(real BPE tokenizer)' : ''}</h3>
      <textarea
        className="tok-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste English, Tamil, code or JSON…"
        aria-label="Text to tokenise"
      />
      <div className="tok-stats">
        <div>
          <strong>{ids.length}</strong> tokens
        </div>
        <div>
          <strong>{text.length}</strong> characters
        </div>
        <div>
          <strong>{text.trim() ? (text.length / Math.max(1, ids.length)).toFixed(1) : '0'}</strong> chars / token
        </div>
      </div>
      {tokenStrings.length > 0 && (
        <div className="tok-chips" aria-label="Token breakdown">
          {tokenStrings.slice(0, 60).map((t, i) => (
            <span key={i} className="tok-chip">
              {t === ' ' ? '␠' : t}
            </span>
          ))}
          {tokenStrings.length > 60 && <span className="tok-chip">+{tokenStrings.length - 60} more</span>}
        </div>
      )}
      <div className="hint">
        {engine === 'loading' && 'Loading real tokenizer (o200k_base — the GPT-4o family encoding)…'}
        {engine === 'real' &&
          'Token counts from the real o200k_base BPE encoding used by GPT-4o-class models. Other models (Claude, Gemini) use different tokenizers, so their counts will differ.'}
        {engine === 'approx' &&
          'APPROXIMATION MODE — real tokenizer unavailable offline; counts use a word/punctuation heuristic and overestimate for most languages. Label any on-camera numbers as approximate.'}
      </div>
    </div>
  );
}

/* ---------------- Context window ---------------- */

function ContextWindow() {
  const [limit, setLimit] = useState(200000);
  const [input, setInput] = useState(45000);
  const [output, setOutput] = useState(2000);
  const used = Math.min(limit, input + output);
  const free = Math.max(0, limit - used);
  const pct = (n: number) => `${Math.max(2, (n / limit) * 100)}%`;

  return (
    <div className="interactive">
      <h3>Context window simulator</h3>
      <div className="calc-grid">
        <div>
          <label htmlFor="cw-limit">Context limit (tokens)</label>
          <select id="cw-limit" value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
            <option value={32000}>32,000 — small model</option>
            <option value={128000}>128,000 — common default</option>
            <option value={200000}>200,000 — long context</option>
            <option value={1000000}>1,000,000 — frontier (where offered)</option>
          </select>
        </div>
        <div>
          <label htmlFor="cw-in">
            Input: prompt + documents + history — <strong>{input.toLocaleString()}</strong>
          </label>
          <input
            id="cw-in"
            type="range"
            min={0}
            max={limit}
            step={1000}
            value={Math.min(input, limit)}
            onChange={(e) => setInput(Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="cw-out">
            Output: response — <strong>{output.toLocaleString()}</strong>
          </label>
          <input
            id="cw-out"
            type="range"
            min={0}
            max={Math.max(1000, Math.floor(limit / 4))}
            step={500}
            value={Math.min(output, Math.floor(limit / 4))}
            onChange={(e) => setOutput(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Free capacity</label>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 20, color: 'var(--accent)' }}>
            {free.toLocaleString()}
          </div>
        </div>
      </div>
      <div className="ctx-bar" role="img" aria-label="Context usage">
        <div className="ctx-seg input" style={{ width: pct(input) }}>
          input
        </div>
        <div className="ctx-seg output" style={{ width: pct(output) }}>
          output
        </div>
        <div className="ctx-seg free" style={{ width: pct(free) }}>
          {free > 0 ? 'free' : ''}
        </div>
      </div>
      <div className="hint">
        When input + output reaches the limit, older messages get truncated or the request fails. A large window
        is working memory — not permanent memory.
      </div>
    </div>
  );
}

/* ---------------- Memory calculator ---------------- */

function MemoryCalculator() {
  const [paramsB, setParamsB] = useState(7);
  const [precision, setPrecision] = useState(16);
  const bytesPer = precision / 8;
  const weightGB = (paramsB * 1e9 * bytesPer) / 1e9;
  const runtimeGB = weightGB * 1.35;

  return (
    <div className="interactive">
      <h3>Local model memory calculator</h3>
      <div className="calc-grid">
        <div>
          <label htmlFor="mc-params">Parameters (billions)</label>
          <input
            id="mc-params"
            type="number"
            min={0.5}
            max={400}
            step={0.5}
            value={paramsB}
            onChange={(e) => setParamsB(Number(e.target.value) || 0)}
          />
        </div>
        <div>
          <label htmlFor="mc-prec">Weight precision</label>
          <select id="mc-prec" value={precision} onChange={(e) => setPrecision(Number(e.target.value))}>
            <option value={16}>FP16 / BF16 — full precision</option>
            <option value={8}>INT8 — 8-bit quantised</option>
            <option value={4}>INT4 — 4-bit quantised</option>
          </select>
        </div>
      </div>
      <div className="calc-result">
        Weights ≈ <strong>{weightGB.toFixed(1)} GB</strong> · plan ≈{' '}
        <strong>{runtimeGB.toFixed(1)} GB</strong> RAM/VRAM including runtime overhead
      </div>
      <div className="calc-note">
        Educational approximation: real usage also depends on context length, KV cache, quantisation format and
        runtime. Always check your runtime's requirements for the exact model file.
      </div>
    </div>
  );
}

/* ---------------- Deployment planner ---------------- */

const DEPLOYMENT_SCENARIOS = [
  {
    label: 'Prototype a customer-support assistant',
    recommendation: 'Start hosted',
    rationale: 'Variable usage and a small team favour provider-managed scaling. Use an approved provider, a data-processing review and a small evaluation set before production.',
    checks: ['Provider contract and region', 'PII redaction policy', 'Per-request cost limit'],
  },
  {
    label: 'Analyse restricted HR policies',
    recommendation: 'Evaluate private deployment',
    rationale: 'The data classification may justify an approved private environment, but the model licence, access controls, audit trail and operating ownership still require review.',
    checks: ['Model licence and permitted use', 'Identity/access controls', 'RAM/VRAM and support owner'],
  },
  {
    label: 'Classify a predictable high-volume ticket stream',
    recommendation: 'Measure both paths',
    rationale: 'A narrow, steady workload may justify self-managed serving, but only after a throughput, accuracy and operations comparison against a hosted small model.',
    checks: ['Volume and latency benchmark', 'GPU/hosting total cost', 'Fallback and monitoring plan'],
  },
  {
    label: 'Run an offline field-service helper',
    recommendation: 'Consider local runtime',
    rationale: 'Intermittent connectivity changes the architecture. Test a smaller quantised model on the actual device and verify quality for the constrained task.',
    checks: ['Device RAM/storage', 'Quantised model quality', 'Offline update process'],
  },
];

function DeploymentPlanner() {
  const [idx, setIdx] = useState(0);
  const scenario = DEPLOYMENT_SCENARIOS[idx];
  return (
    <div className="interactive deployment-planner">
      <div className="interactive-kicker">Interactive teaching aid · not a benchmark or procurement decision</div>
      <h3>Deployment planner — choose the operating model before choosing a logo</h3>
      <div className="deployment-grid">
        <div>
          <label htmlFor="dp-scenario">Professional scenario</label>
          <select id="dp-scenario" value={idx} onChange={(e) => setIdx(Number(e.target.value))}>
            {DEPLOYMENT_SCENARIOS.map((item, i) => (
              <option key={item.label} value={i}>{item.label}</option>
            ))}
          </select>
        </div>
        <div className="deployment-result">
          <span>Starting point</span>
          <strong>{scenario.recommendation}</strong>
          <p>{scenario.rationale}</p>
        </div>
      </div>
      <div className="deployment-checks">
        <span>Verify before recording or production:</span>
        <ul>{scenario.checks.map((check) => <li key={check}>{check}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---------------- API cost calculator ---------------- */

function ApiCalculator() {
  const [inTok, setInTok] = useState(2000);
  const [outTok, setOutTok] = useState(800);
  const [inPrice, setInPrice] = useState(2.5);
  const [outPrice, setOutPrice] = useState(10);
  const cost = (inTok / 1e6) * inPrice + (outTok / 1e6) * outPrice;

  return (
    <div className="interactive">
      <h3>API cost calculator (hypothetical pricing — teaching only)</h3>
      <div className="calc-grid">
        <div>
          <label htmlFor="ac-in">Input tokens per request</label>
          <input id="ac-in" type="number" min={0} step={100} value={inTok} onChange={(e) => setInTok(Number(e.target.value) || 0)} />
        </div>
        <div>
          <label htmlFor="ac-out">Output tokens per request</label>
          <input id="ac-out" type="number" min={0} step={100} value={outTok} onChange={(e) => setOutTok(Number(e.target.value) || 0)} />
        </div>
        <div>
          <label htmlFor="ac-ip">Input price (US$ / 1M tokens)</label>
          <input id="ac-ip" type="number" min={0} step={0.1} value={inPrice} onChange={(e) => setInPrice(Number(e.target.value) || 0)} />
        </div>
        <div>
          <label htmlFor="ac-op">Output price (US$ / 1M tokens)</label>
          <input id="ac-op" type="number" min={0} step={0.1} value={outPrice} onChange={(e) => setOutPrice(Number(e.target.value) || 0)} />
        </div>
      </div>
      <div className="calc-result">
        Cost per request ≈ <strong>${cost.toFixed(4)}</strong> · per 1,000 requests ≈{' '}
        <strong>${(cost * 1000).toFixed(2)}</strong>
      </div>
      <div className="calc-note">
        Hypothetical pricing for teaching purposes — excludes caching, tool calls, taxes and infrastructure. Check
        each provider's official pricing page for current figures.
      </div>
    </div>
  );
}

/* ---------------- Before / after comparison ---------------- */

interface BeforeAfterProps {
  title?: string;
  beforeLabel?: string;
  afterLabel?: string;
  before: string[];
  after: string[];
}

function BeforeAfter(raw: Record<string, unknown>) {
  const p = raw as unknown as BeforeAfterProps;
  return (
    <div className="interactive">
      <h3>{p.title ?? 'Before / after'}</h3>
      <div className="ba-grid">
        <div className="ba-pane ba-before">
          <div className="ba-head">{p.beforeLabel ?? 'Before'}</div>
          <ul>
            {(p.before ?? []).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="ba-pane ba-after">
          <div className="ba-head">{p.afterLabel ?? 'After'}</div>
          <ul>
            {(p.after ?? []).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Model selector (teaching decision aid) ---------------- */

const TASK_OPTIONS = [
  {
    task: 'Draft a professional email',
    kind: 'General-purpose',
    pick: 'A fast general-purpose chat model',
    why: 'Straightforward generation — speed and cost matter more than deep reasoning.',
  },
  {
    task: 'Decide between three vendor proposals',
    kind: 'Reasoning',
    pick: 'A reasoning-oriented model',
    why: 'Multi-step trade-off analysis benefits from visible deliberation.',
  },
  {
    task: 'Fix a failing unit test',
    kind: 'Coding',
    pick: 'A coding-specialised model (IDE or agent)',
    why: 'Repository context and code-native training data drive the difference.',
  },
  {
    task: 'Extract fields from an invoice image',
    kind: 'Multimodal',
    pick: 'A multimodal model with vision input',
    why: 'The task starts with pixels — a text-only model cannot see the document.',
  },
  {
    task: 'Summarise a 300-page handbook',
    kind: 'Long context',
    pick: 'A long-context model — or chunk with retrieval',
    why: 'The whole document must fit the window, or you summarise section by section.',
  },
  {
    task: 'Classify 50,000 support tickets cheaply',
    kind: 'Small / fine-tuned',
    pick: 'A small model or a fine-tuned classifier',
    why: 'High volume, narrow task — a frontier model is the wrong cost curve.',
  },
];

function ModelSelector() {
  const [idx, setIdx] = useState(0);
  const t = TASK_OPTIONS[idx];
  return (
    <div className="interactive">
      <h3>Model selector — match the task to the model</h3>
      <div className="calc-grid">
        <div>
          <label htmlFor="ms-task">Your task</label>
          <select id="ms-task" value={idx} onChange={(e) => setIdx(Number(e.target.value))}>
            {TASK_OPTIONS.map((o, i) => (
              <option key={o.task} value={i}>
                {o.task}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Capability needed</label>
          <div className="calc-result" style={{ marginTop: 0 }}>
            <strong>{t.kind}</strong>
          </div>
        </div>
      </div>
      <div className="calc-result">
        Start with <strong>{t.pick}</strong>
      </div>
      <div className="calc-note">{t.why}</div>
      <div className="hint">
        Teaching decision aid — not a benchmark. Model line-ups change constantly; verify with current
        model cards, pricing pages and your own small evaluation before committing.
      </div>
    </div>
  );
}

/* ---------------- Universal prompt builder ---------------- */

function PromptBuilder() {
  const [role, setRole] = useState('a senior business analyst');
  const [context, setContext] = useState(
    'Northstar Technologies is a fictional 200-person services company planning its 2027 tooling budget.',
  );
  const [task, setTask] = useState('Draft a one-page recommendation for adopting an AI coding assistant');
  const [format, setFormat] = useState('Markdown: 3 options, each with cost, risk and a recommendation');
  const [limits, setLimits] = useState('No invented statistics; mark unknowns as "to confirm"; under 400 words');

  const prompt = [
    `Role: You are ${role}.`,
    `Context: ${context}`,
    `Task: ${task}`,
    `Output format: ${format}`,
    `Constraints: ${limits}`,
  ].join('\n');

  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="interactive">
      <h3>Universal prompt builder — role → context → task → format → constraints</h3>
      <div className="calc-grid">
        <div>
          <label htmlFor="pb-role">Role</label>
          <input id="pb-role" value={role} onChange={(e) => setRole(e.target.value)} />
        </div>
        <div>
          <label htmlFor="pb-task">Task</label>
          <input id="pb-task" value={task} onChange={(e) => setTask(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="pb-ctx">Context</label>
          <textarea id="pb-ctx" rows={2} value={context} onChange={(e) => setContext(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="pb-fmt">Output format</label>
          <input id="pb-fmt" value={format} onChange={(e) => setFormat(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="pb-lim">Constraints</label>
          <input id="pb-lim" value={limits} onChange={(e) => setLimits(e.target.value)} />
        </div>
      </div>
      <pre className="pb-out">{prompt}</pre>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button type="button" className="copy-btn" onClick={copy}>
          {copied ? 'Copied' : 'Copy prompt'}
        </button>
        <span className="hint" style={{ margin: 0 }}>
          Edit any field — the prompt updates live.
        </span>
      </div>
    </div>
  );
}

/* ---------------- Employee directory (simulation) ---------------- */

const DIRECTORY = [
  ['Asha Menon', 'asha@northstar.example', 'Engineering', 'Active'],
  ['Rahul Verma', 'rahul@northstar.example', 'QA', 'On leave'],
  ['Priya Nair', 'priya@northstar.example', 'Engineering', 'Active'],
  ['Kabir Singh', 'kabir@northstar.example', 'Support', 'Active'],
  ['Meera Iyer', 'meera@northstar.example', 'Design', 'Active'],
  ['Joel Mathew', 'joel@northstar.example', 'Sales', 'Inactive'],
  ['Sara Khan', 'sara@northstar.example', 'QA', 'Active'],
  ['Dev Patel', 'dev@northstar.example', 'Engineering', 'On leave'],
  ['Nisha Rao', 'nisha@northstar.example', 'Design', 'Active'],
  ['Vikram Shah', 'vikram@northstar.example', 'Sales', 'Active'],
  ['Tara Bose', 'tara@northstar.example', 'Support', 'Active'],
  ['Imran Sheikh', 'imran@northstar.example', 'Engineering', 'Active'],
  ['Leah Thomas', 'leah@northstar.example', 'QA', 'Active'],
  ['Rohan Gupta', 'rohan@northstar.example', 'Sales', 'Active'],
  ['Anita Desai', 'anita@northstar.example', 'Design', 'On leave'],
  ['George Mathew', 'george@northstar.example', 'Support', 'Active'],
  ['Isha Kapoor', 'isha@northstar.example', 'Engineering', 'Active'],
  ['Farhan Ali', 'farhan@northstar.example', 'QA', 'Active'],
  ['Divya Menon', 'divya@northstar.example', 'Sales', 'Active'],
  ['Peter Dsouza', 'peter@northstar.example', 'Support', 'Inactive'],
];

function EmployeeDirectory() {
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const [status, setStatus] = useState('');

  const rows = DIRECTORY.filter(
    ([name, email, d, s]) =>
      (!q || name.toLowerCase().includes(q.toLowerCase()) || email.toLowerCase().includes(q.toLowerCase())) &&
      (!dept || d === dept) &&
      (!status || s === status),
  );

  return (
    <div className="interactive">
      <h3>
        Employee directory search{' '}
        <span className="sim-badge">SIMULATION — fictional data, runs in your browser</span>
      </h3>
      <div className="dir-controls">
        <input
          aria-label="Search employees"
          placeholder="Search name or email…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select aria-label="Department" value={dept} onChange={(e) => setDept(e.target.value)}>
          <option value="">All departments</option>
          {['Engineering', 'QA', 'Design', 'Support', 'Sales'].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {['Active', 'On leave', 'Inactive'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button
          type="button"
          className="copy-btn"
          onClick={() => {
            setQ('');
            setDept('');
            setStatus('');
          }}
        >
          Reset
        </button>
      </div>
      <div className="sim-count">
        {rows.length} of {DIRECTORY.length} employees
      </div>
      <div className="sim-table-wrap">
        <table className="sim-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, email, d, s]) => (
              <tr key={email}>
                <td>{name}</td>
                <td>{email}</td>
                <td>{d}</td>
                <td>
                  <span className={`chip chip-${s === 'Active' ? 'ok' : s === 'On leave' ? 'warn' : 'off'}`}>{s}</span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="sim-empty">
                  No employees match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="hint">
        This simulation mirrors the Django demo's search + department/status filters (Section 04) without a
        server. The real implementation ships in the ems-after download.
      </div>
    </div>
  );
}

/* ---------------- Leave-management dashboard (simulation) ---------------- */

interface LeaveRequest {
  id: number;
  who: string;
  type: string;
  dates: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

const INITIAL_REQUESTS: LeaveRequest[] = [
  { id: 1, who: 'Asha Menon', type: 'Annual leave', dates: '24-28 Nov 2026', status: 'Pending' },
  { id: 2, who: 'Dev Patel', type: 'Sick leave', dates: '02-03 Dec 2026', status: 'Approved' },
  { id: 3, who: 'Rahul Verma', type: 'Parental leave', dates: '01 Dec - 28 Feb', status: 'Pending' },
  { id: 4, who: 'Meera Iyer', type: 'Annual leave', dates: '10-14 Nov 2026', status: 'Approved' },
  { id: 5, who: 'Nisha Rao', type: 'Casual leave', dates: '18 Nov 2026', status: 'Rejected' },
];

function LeaveDashboard() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const act = (id: number, status: 'Approved' | 'Rejected') =>
    setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));

  const pending = requests.filter((r) => r.status === 'Pending').length;
  const approved = requests.filter((r) => r.status === 'Approved').length;
  const rejected = requests.filter((r) => r.status === 'Rejected').length;

  return (
    <div className="interactive">
      <h3>
        Leave-management dashboard{' '}
        <span className="sim-badge">SIMULATION — actions only change this page</span>
      </h3>
      <div className="lb-cards">
        <div className="lb-card">
          <span>Pending</span>
          <strong>{pending}</strong>
        </div>
        <div className="lb-card">
          <span>Approved</span>
          <strong>{approved}</strong>
        </div>
        <div className="lb-card">
          <span>Rejected</span>
          <strong>{rejected}</strong>
        </div>
      </div>
      <div className="sim-table-wrap">
        <table className="sim-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id}>
                <td>{r.who}</td>
                <td>{r.type}</td>
                <td>{r.dates}</td>
                <td>
                  <span
                    className={`chip chip-${r.status === 'Approved' ? 'ok' : r.status === 'Pending' ? 'warn' : 'off'}`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="lb-actions">
                  <button
                    type="button"
                    className="lb-btn approve"
                    disabled={r.status === 'Approved'}
                    onClick={() => act(r.id, 'Approved')}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="lb-btn reject"
                    disabled={r.status === 'Rejected'}
                    onClick={() => act(r.id, 'Rejected')}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
        <button type="button" className="copy-btn" onClick={() => setRequests(INITIAL_REQUESTS)}>
          Reset requests
        </button>
      </div>
      <div className="hint">
        Functional prototype of the Section 05 wireframe — approve/reject updates the cards and chips live.
        No data leaves this page; the full stack version is the Django EMS download.
      </div>
    </div>
  );
}

/* ---------------- Dispatcher ---------------- */

export function Interactive({ name, props }: Props) {
  switch (name) {
    case 'tokenisation':
      return <Tokenisation />;
    case 'contextWindow':
      return <ContextWindow />;
    case 'memoryCalculator':
      return <MemoryCalculator />;
    case 'deploymentPlanner':
      return <DeploymentPlanner />;
    case 'apiCalculator':
      return <ApiCalculator />;
    case 'beforeAfter':
      return <BeforeAfter {...(props ?? {})} />;
    case 'modelSelector':
      return <ModelSelector />;
    case 'promptBuilder':
      return <PromptBuilder />;
    case 'employeeDirectory':
      return <EmployeeDirectory />;
    case 'leaveDashboard':
      return <LeaveDashboard />;
    default:
      return (
        <div className="interactive">
          <h3>Interactive “{name}” not available</h3>
        </div>
      );
  }
}
