import { Settings } from 'lucide-react';

export default function SettingsView() {
  return (
    <div style={{ padding: '48px 0', display: 'flex', justifyContent: 'center' }}>
      <article className="card" style={{ maxWidth: 480, textAlign: 'center' }}>
        <div className="card-icon purple" style={{ margin: '0 auto 16px' }}><Settings size={20} /></div>
        <h4>Settings</h4>
        <p>Configure AI provider, local/cloud preference, retention, and data export.</p>
        <span className="coming">PLANNED · MILESTONE 1</span>
      </article>
    </div>
  );
}