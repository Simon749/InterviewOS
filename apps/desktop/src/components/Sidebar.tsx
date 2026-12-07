import { Activity, BookOpen, BrainCircuit, Code2, LayoutDashboard, Settings, ShieldCheck } from 'lucide-react';
import type { ViewId } from '../App';

type SidebarProps = {
  active: ViewId;
  onNavigate: (id: ViewId) => void;
};

const workspaceNav: { id: ViewId; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
  { id: 'sessions', label: 'Practice sessions', icon: <Activity size={17} /> },
  { id: 'knowledge', label: 'Knowledge base', icon: <BookOpen size={17} /> },
  { id: 'coding', label: 'Coding practice', icon: <Code2 size={17} /> },
];

const preferencesNav: { id: ViewId; label: string; icon: React.ReactNode }[] = [
  { id: 'settings', label: 'Settings', icon: <Settings size={17} /> },
];

export default function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><BrainCircuit size={22} /></div>
        <div><strong>InterviewOS</strong><small>PERSONAL WORKSPACE</small></div>
      </div>

      <div className="nav-label">WORKSPACE</div>
      <nav>
        {workspaceNav.map(item => (
          <a
            key={item.id}
            className={active === item.id ? 'active' : undefined}
            onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
            style={{ cursor: 'pointer' }}
          >
            {item.icon} {item.label}
          </a>
        ))}
      </nav>

      <div className="nav-label settings-label">PREFERENCES</div>
      <nav>
        {preferencesNav.map(item => (
          <a
            key={item.id}
            className={active === item.id ? 'active' : undefined}
            onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
            style={{ cursor: 'pointer' }}
          >
            {item.icon} {item.label}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <ShieldCheck size={17} />
        <span>Privacy-first by design</span>
      </div>
    </aside>
  );
}