export interface RefLink {
  label: string;
  url: string;
}

export interface PromptDef {
  id: string;
  title: string;
  purpose: string;
  targetApp: string;
  inputs: string[];
  text: string;
  expected: string;
  steps: string[];
  references: RefLink[];
  backup: string;
}

export interface DemoSpec {
  title: string;
  useCase: string;
  inputs: string[];
  promptId?: string;
  manualPrompt?: string;
  steps: string[];
  expected: string[];
  verification: string[];
  narration: string;
  duration: string;
  references: RefLink[];
  downloads: { label: string; path: string }[];
  backup: string;
  status: 'executed' | 'illustrative';
}

export type Block =
  | { kind: 'prose'; title?: string; text: string[] }
  | { kind: 'bullets'; title?: string; items: string[] }
  | { kind: 'table'; title?: string; headers: string[]; rows: string[][] }
  | { kind: 'callout'; text: string }
  | { kind: 'prompt'; promptId: string }
  | { kind: 'demo'; demo: DemoSpec }
  | { kind: 'diagram'; name: string; caption?: string }
  | { kind: 'component'; name: string; props?: Record<string, unknown> }
  | { kind: 'image'; src: string; caption: string }
  | { kind: 'notes'; text: string[] }
  | { kind: 'pending'; text: string };

export interface Topic {
  id: string;
  title: string;
  timestamp?: string;
  duration?: string;
  pending?: boolean;
  blocks: Block[];
}

export interface Section {
  id: string;
  number: string;
  title: string;
  timeRange: string;
  duration: string;
  pending?: boolean;
  pendingNote?: string;
  intro?: string;
  topics: Topic[];
}
