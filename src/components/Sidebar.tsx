import { sections } from '../data/curriculum';

interface Props {
  open: boolean;
  activeId: string;
  onNavigate: (idx: number) => void;
}

import { allTopics } from '../data/curriculum';

export function Sidebar({ open, activeId, onNavigate }: Props) {
  return (
    <nav className={`sidebar${open ? '' : ' collapsed'}`} aria-label="Curriculum navigation">
      <div className="sidebar-head">
        <h1>AI Engineering &amp; Agentic Development</h1>
        <div className="sub">Masterclass recording workspace · 60 min</div>
      </div>

      {sections.map((sec) => (
        <div key={sec.id} className={`sidebar-section${sec.pending ? ' pending' : ''}`}>
          <div className="sec-title">
            <span>
              {sec.number !== '—' ? `${sec.number}. ` : ''}
              {sec.title.replace(/^Section \d+ — /, '')}
            </span>
            <span className="sec-time">{sec.timeRange}</span>
          </div>
          {sec.topics.map((t) => {
            const idx = allTopics.findIndex((x) => x.topic.id === t.id);
            return (
              <button
                key={t.id}
                className={`topic-item${t.id === activeId ? ' active' : ''}`}
                onClick={() => onNavigate(idx)}
              >
                <span>
                  {t.pending && <span className="pending-dot">◆ </span>}
                  {t.title}
                </span>
                {t.timestamp && <span className="ts">{t.timestamp}</span>}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
