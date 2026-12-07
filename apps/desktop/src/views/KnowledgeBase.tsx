import { BookOpen } from 'lucide-react';

export default function KnowledgeBase() {
  return (
    <div style={{ padding: '48px 0', display: 'flex', justifyContent: 'center' }}>
      <article className="card" style={{ maxWidth: 480, textAlign: 'center' }}>
        <div className="card-icon green" style={{ margin: '0 auto 16px' }}><BookOpen size={20} /></div>
        <h4>Knowledge base</h4>
        <p>Import your CV, project summaries, and skills. Build a personal reference library.</p>
        <span className="coming">PLANNED · MILESTONE 5</span>
      </article>
    </div>
  );
}