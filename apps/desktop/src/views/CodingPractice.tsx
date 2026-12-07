import { Code2 } from 'lucide-react';

export default function CodingPractice() {
  return (
    <div style={{ padding: '48px 0', display: 'flex', justifyContent: 'center' }}>
      <article className="card" style={{ maxWidth: 480, textAlign: 'center' }}>
        <div className="card-icon blue" style={{ margin: '0 auto 16px' }}><Code2 size={20} /></div>
        <h4>Coding practice</h4>
        <p>Solve exercises with AI hints, test-case generation, and complexity discussion.</p>
        <span className="coming">PLANNED · MILESTONE 6</span>
      </article>
    </div>
  );
}