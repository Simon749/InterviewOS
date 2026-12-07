import { useState } from 'react';
import { Activity, BrainCircuit, Database, Mic, ShieldCheck, Square } from 'lucide-react';

export default function Dashboard() {
  const [sessionActive, setSessionActive] = useState(false);

  return (
    <>
      <section className="welcome">
        <div>
          <span className="eyebrow light">INTERVIEWOS / HOME</span>
          <h2>Build confidence through practice.</h2>
          <p>Prepare, reason through technical problems and learn from every practice session.</p>
        </div>
        <div className="welcome-icon"><BrainCircuit size={52} /></div>
      </section>

      <section className="section-head">
        <div><h3>Workspace overview</h3><p>Your tools and session controls</p></div>
      </section>

      <div className="cards">
        <article className="card">
          <div className="card-icon purple"><Mic size={20} /></div>
          <h4>Audio intelligence</h4>
          <p>Speech transcription for practice sessions, with explicit microphone permission.</p>
          <span className="coming">PLANNED · MILESTONE 2</span>
        </article>
        <article className="card">
          <div className="card-icon blue"><Activity size={20} /></div>
          <h4>Visual understanding</h4>
          <p>Understand user-selected practice material with permission and visible capture status.</p>
          <span className="coming">PLANNED · MILESTONE 3</span>
        </article>
        <article className="card">
          <div className="card-icon green"><Database size={20} /></div>
          <h4>Personal knowledge</h4>
          <p>Organize verified skills, CV facts, project notes and learning history.</p>
          <span className="coming">PLANNED · MILESTONE 5</span>
        </article>
      </div>

      <section className="session-panel">
        <div>
          <div className="panel-title">
            <span className={`status-dot ${sessionActive ? 'live' : ''}`}></span>
            <h3>{sessionActive ? 'Practice session active' : 'Ready for a practice session'}</h3>
          </div>
          <p>
            {sessionActive
              ? 'This starter session is a UI demonstration. No microphone or screen is being captured.'
              : 'Start a local practice workspace. Capture features are not enabled in this starter build.'}
          </p>
        </div>
        <button
          className={sessionActive ? 'stop-button' : 'primary-button'}
          onClick={() => setSessionActive(v => !v)}
        >
          {sessionActive
            ? <><Square size={15} /> End demo session</>
            : <><Activity size={16} /> Start demo session</>}
        </button>
      </section>

      <section className="notice">
        <ShieldCheck size={19} />
        <div>
          <strong>Capture is off</strong>
          <p>No microphone, screen, camera or system audio is being captured by this starter application. Future capture features will require explicit permission and remain visibly indicated.</p>
        </div>
      </section>
    </>
  );
}