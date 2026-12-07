import { Activity } from 'lucide-react';

export default function PracticeSessions() {
  return (
    <div style={{ padding: '48px 0', display: 'flex', justifyContent: 'center' }}>
      <article className="card" style={{ maxWidth: 480, textAlign: 'center' }}>
        <div className="card-icon purple" style={{ margin: '0 auto 16px' }}><Activity size={20} /></div>
        <h4>Practice sessions</h4>
        <p>Create, run, and review mock interview sessions with AI feedback.</p>
        <span className="coming">PLANNED · MILESTONE 1</span>
      </article>
    </div>
  );
}