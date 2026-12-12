import { useCallback, useEffect, useState } from 'react';
import { allTopics } from './data/curriculum';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { SearchDialog } from './components/SearchDialog';
import { InstructorNotes } from './components/InstructorNotes';

export default function App() {
  const [topicIdx, setTopicIdx] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notesOn, setNotesOn] = useState(false);
  const [present, setPresent] = useState(false);
  const [recording, setRecording] = useState(() => localStorage.getItem('ai-masterclass.recording') === 'true');
  const [searchOpen, setSearchOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const current = allTopics[topicIdx];

  const go = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(allTopics.length - 1, idx));
    setTopicIdx(clamped);
    setSearchOpen(false);
    document.querySelector('.content')?.scrollTo({ top: 0 });
  }, []);

  const copy = useCallback((text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      if (searchOpen) return;

      if (e.key === '/' && !typing) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (typing) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        go(topicIdx + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        go(topicIdx - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        setPresent((p) => {
          if (!p) document.documentElement.requestFullscreen?.().catch(() => {});
          else document.fullscreenElement && document.exitFullscreen?.().catch(() => {});
          return !p;
        });
      } else if (e.key === 'n' || e.key === 'N') {
        setNotesOn((v) => !v);
      } else if (e.key === 'b' || e.key === 'B') {
        setSidebarOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, topicIdx, searchOpen]);

  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) setPresent(false);
    };
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Presentation mode hides instructor-only content
  useEffect(() => {
    if (present) setNotesOn(false);
  }, [present]);

  const progress = allTopics.length > 1 ? (topicIdx / (allTopics.length - 1)) * 100 : 0;

  return (
    <div className={`app${present ? ' presentation' : ''}${recording ? ' recording' : ''}`}>
      <Sidebar
        open={sidebarOpen}
        activeId={current.topic.id}
        onNavigate={go}
      />

      <div className="main">
        <div className="topbar">
          <button className="tb-btn" onClick={() => setSidebarOpen((v) => !v)} title="Toggle sidebar (B)">
            {sidebarOpen ? '⟨ Hide' : '⟩ Show'} sidebar
          </button>
          <span className="rec-time">
            {current.section.number} · {current.topic.timestamp ?? current.section.timeRange}
          </span>
          <span className="spacer" />
          <button className="tb-btn" onClick={() => setSearchOpen(true)} title="Search (/)">
            Search <span className="kbd">/</span>
          </button>
          <button
            className={`tb-btn${notesOn ? ' on' : ''}`}
            onClick={() => setNotesOn((v) => !v)}
            title="Instructor notes (N)"
          >
            Notes <span className="kbd">N</span>
          </button>
          <button className={`tb-btn${recording ? ' on' : ''}`} aria-pressed={recording} onClick={() => setRecording((value) => { localStorage.setItem('ai-masterclass.recording', String(!value)); if (!value) setNotesOn(false); return !value; })}>Recording Mode</button>
          <button
            className={`tb-btn${present ? ' on' : ''}`}
            onClick={() => {
              setPresent((p) => {
                if (!p) document.documentElement.requestFullscreen?.().catch(() => {});
                else document.fullscreenElement && document.exitFullscreen?.().catch(() => {});
                return !p;
              });
            }}
            title="Presentation mode (F)"
          >
            Present <span className="kbd">F</span>
          </button>
          <button className="tb-btn" onClick={() => go(topicIdx - 1)} title="Previous topic (←)">
            ←
          </button>
          <button className="tb-btn" onClick={() => go(topicIdx + 1)} title="Next topic (→)">
            →
          </button>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="content">
          <div className="content-inner">
            <TopicView
              section={current.section}
              topic={current.topic}
              copy={copy}
              copiedId={copiedId}
              present={present}
              recording={recording}
            />
          </div>
          {notesOn && !recording && !present && <InstructorNotes key={`${current.section.id}/${current.topic.id}`} section={current.section} topic={current.topic} />}
        </div>
      </div>

      {searchOpen && (
        <SearchDialog
          onNavigate={go}
          onClose={() => setSearchOpen(false)}
        />
      )}
    </div>
  );
}
