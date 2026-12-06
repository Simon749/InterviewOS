import { useEffect, useState } from 'react';
import { Activity, BookOpen, BrainCircuit, Code2, Database, LayoutDashboard, Mic, Settings, ShieldCheck, Square, Wifi, WifiOff } from 'lucide-react';
import { getHealth } from './lib/api';

type ApiState = 'checking' | 'online' | 'offline';

export default function App() {
  const [apiState, setApiState] = useState<ApiState>('checking');
  const [sessionActive, setSessionActive] = useState(false);

  useEffect(() => {
    let alive = true;
    getHealth().then(() => alive && setApiState('online')).catch(() => alive && setApiState('offline'));
    return () => { alive = false; };
  }, []);

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><BrainCircuit size={22}/></div><div><strong>InterviewOS</strong><small>PERSONAL WORKSPACE</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>
        <a className="active"><LayoutDashboard size={17}/> Dashboard</a>
        <a><Activity size={17}/> Practice sessions</a>
        <a><BookOpen size={17}/> Knowledge base</a>
        <a><Code2 size={17}/> Coding practice</a>
      </nav>
      <div className="nav-label settings-label">PREFERENCES</div>
      <nav><a><Settings size={17}/> Settings</a></nav>
      <div className="sidebar-bottom"><ShieldCheck size={17}/><span>Privacy-first by design</span></div>
    </aside>

    <main className="main">
      <header className="topbar"><div><span className="eyebrow">YOUR WORKSPACE</span><h1>Dashboard</h1></div><div className="api-pill">{apiState === 'online' ? <Wifi size={15}/> : <WifiOff size={15}/>} API {apiState}</div></header>
      <section className="welcome"><div><span className="eyebrow light">INTERVIEWOS / HOME</span><h2>Build confidence through practice.</h2><p>Prepare, reason through technical problems and learn from every practice session.</p></div><div className="welcome-icon"><BrainCircuit size={52}/></div></section>

      <section className="section-head"><div><h3>Workspace overview</h3><p>Your tools and session controls</p></div></section>
      <div className="cards">
        <article className="card"><div className="card-icon purple"><Mic size={20}/></div><h4>Audio intelligence</h4><p>Speech transcription for practice sessions, with explicit microphone permission.</p><span className="coming">PLANNED · MILESTONE 2</span></article>
        <article className="card"><div className="card-icon blue"><Activity size={20}/></div><h4>Visual understanding</h4><p>Understand user-selected practice material with permission and visible capture status.</p><span className="coming">PLANNED · MILESTONE 3</span></article>
        <article className="card"><div className="card-icon green"><Database size={20}/></div><h4>Personal knowledge</h4><p>Organize verified skills, CV facts, project notes and learning history.</p><span className="coming">PLANNED · MILESTONE 5</span></article>
      </div>

      <section className="session-panel"><div><div className="panel-title"><span className={`status-dot ${sessionActive ? 'live' : ''}`}></span><h3>{sessionActive ? 'Practice session active' : 'Ready for a practice session'}</h3></div><p>{sessionActive ? 'This starter session is a UI demonstration. No microphone or screen is being captured.' : 'Start a local practice workspace. Capture features are not enabled in this starter build.'}</p></div><button className={sessionActive ? 'stop-button' : 'primary-button'} onClick={() => setSessionActive(v => !v)}>{sessionActive ? <><Square size={15}/> End demo session</> : <><Activity size={16}/> Start demo session</>}</button></section>

      <section className="notice"><ShieldCheck size={19}/><div><strong>Capture is off</strong><p>No microphone, screen, camera or system audio is being captured by this starter application. Future capture features will require explicit permission and remain visibly indicated.</p></div></section>
      <footer>InterviewOS v0.1.0 <span>Local-first · Hybrid AI · User-controlled</span></footer>
    </main>
  </div>;
}
