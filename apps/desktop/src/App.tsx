import { useEffect, useState } from 'react';
import { BrainCircuit, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { getHealth } from './lib/api';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import PracticeSessions from './views/PracticeSessions';
import KnowledgeBase from './views/KnowledgeBase';
import CodingPractice from './views/CodingPractice';
import SettingsView from './views/Settings';

export type ViewId = 'dashboard' | 'sessions' | 'knowledge' | 'coding' | 'settings';
type ApiState = 'checking' | 'online' | 'offline';

const viewTitles: Record<ViewId, string> = {
  dashboard: 'Dashboard',
  sessions: 'Practice sessions',
  knowledge: 'Knowledge base',
  coding: 'Coding practice',
  settings: 'Settings',
};

export default function App() {
  const [view, setView] = useState<ViewId>('dashboard');
  const [apiState, setApiState] = useState<ApiState>('checking');
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const check = () => {
      getHealth()
        .then(() => !cancelled && setApiState('online'))
        .catch(() => !cancelled && setApiState('offline'));
    };
    check();
    const id = window.setInterval(check, 5000);
    return () => { cancelled = true; window.clearInterval(id); };
  }, []);

  return (
    <div className="shell">
      <Sidebar active={view} onNavigate={setView} />
      <main className="main">
        <header className="topbar">
          <div><span className="eyebrow">YOUR WORKSPACE</span><h1>{viewTitles[view]}</h1></div>
          <div className="api-pill">
            {apiState === 'online' ? <Wifi size={15} /> : <WifiOff size={15} />} API {apiState}
          </div>
        </header>

        {view === 'dashboard' && (
          <Dashboard onStartSession={(id) => { setSelectedSessionId(id); setView('sessions'); }} />
        )}
        {view === 'sessions' && (
          <PracticeSessions
            selectedId={selectedSessionId}
            onSelect={(id) => setSelectedSessionId(id)}
            onBack={() => setSelectedSessionId(null)}
          />
        )}
        {view === 'knowledge' && <KnowledgeBase />}
        {view === 'coding' && <CodingPractice />}
        {view === 'settings' && <SettingsView />}

        <footer>InterviewOS v0.1.0 <span>Local-first · Hybrid AI · User-controlled</span></footer>
      </main>
    </div>
  );
}