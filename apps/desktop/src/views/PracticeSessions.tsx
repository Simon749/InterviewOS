import { useEffect, useState } from 'react';
import {
  Activity, ArrowLeft, Plus, Trash2, Pause, Square, Send
} from 'lucide-react';
import {
  listSessions, createSession, getSession, updateSession, deleteSession, addQuestion,
  type SessionOut, type SessionDetailOut, type QuestionOut,
} from '../lib/api';

type PracticeSessionsProps = {
  selectedId: string | null;
  onSelect: (id: string) => void;
  onBack: () => void;
};

type SessionFormData = {
  title: string;
  role_target: string;
  company: string;
  mode: string;
  notes: string;
};

const emptyForm: SessionFormData = {
  title: '', role_target: '', company: '', mode: 'mock', notes: '',
};

export default function PracticeSessions({ selectedId, onSelect, onBack }: PracticeSessionsProps) {
  const [sessions, setSessions] = useState<SessionOut[]>([]);
  const [detail, setDetail] = useState<SessionDetailOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<SessionFormData>(emptyForm);
  const [questionText, setQuestionText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const refreshList = async () => {
    try {
      const data = await listSessions();
      setSessions(data);
    } catch (err) {
      setError('Failed to load sessions');
    } finally {
      setLoading(false);
    }
  };

  const refreshDetail = async (id: string) => {
    try {
      const data = await getSession(id);
      setDetail(data);
    } catch (err) {
      setError('Failed to load session');
    }
  };

  useEffect(() => {
    refreshList();
  }, []);

  useEffect(() => {
    if (selectedId) {
      refreshDetail(selectedId);
    } else {
      setDetail(null);
      refreshList();
    }
  }, [selectedId]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const session = await createSession(form);
      setShowCreate(false);
      setForm(emptyForm);
      onSelect(session.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create session');
    }
  };

  const handleUpdateStatus = async (status: string) => {
    if (!selectedId) return;
    try {
      await updateSession(selectedId, { status });
      refreshDetail(selectedId);
    } catch (err) {
      setError('Failed to update session');
    }
  };

  const handleDelete = async () => {
    if (!selectedId || !confirm('Delete this session?')) return;
    try {
      await deleteSession(selectedId);
      onBack();
    } catch (err) {
      setError('Failed to delete session');
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !questionText.trim()) return;
    try {
      await addQuestion(selectedId, { question_text: questionText.trim() });
      setQuestionText('');
      refreshDetail(selectedId);
    } catch (err) {
      setError('Failed to add question');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '8px 12px', marginBottom: 12,
    background: '#1e293b', border: '1px solid #334155', borderRadius: 6,
    color: '#f1f5f9', fontSize: 14,
  };

  if (loading) return <div style={{ padding: 48, textAlign: 'center' }}>Loading sessions...</div>;

  // --- Detail View ---
  if (selectedId && detail) {
    return (
      <div>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
          <ArrowLeft size={16} /> Back to sessions
        </button>

        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ margin: '0 0 4px' }}>{detail.title}</h3>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: 14 }}>
                {detail.role_target} {detail.company && `· ${detail.company}`} · {detail.mode} · <strong>{detail.status}</strong>
              </p>
              {detail.notes && <p style={{ margin: '8px 0 0', fontSize: 13, color: '#cbd5e1' }}>{detail.notes}</p>}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {detail.status === 'active' && (
                <button className="primary-button" onClick={() => handleUpdateStatus('paused')} style={{ padding: '6px 12px', fontSize: 13 }}>
                  <Pause size={14} /> Pause
                </button>
              )}
              {detail.status === 'paused' && (
                <button className="primary-button" onClick={() => handleUpdateStatus('active')} style={{ padding: '6px 12px', fontSize: 13 }}>
                  <Activity size={14} /> Resume
                </button>
              )}
              {detail.status !== 'ended' && (
                <button className="stop-button" onClick={() => handleUpdateStatus('ended')} style={{ padding: '6px 12px', fontSize: 13 }}>
                  <Square size={14} /> End
                </button>
              )}
              <button onClick={handleDelete} style={{ background: '#7f1d1d', border: 'none', borderRadius: 6, padding: '6px 12px', color: '#fecaca', cursor: 'pointer' }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>

        <h4 style={{ margin: '0 0 12px' }}>Questions ({detail.questions.length})</h4>
        {detail.questions.map(q => (
          <div key={q.id} className="card" style={{ marginBottom: 12 }}>
            <p style={{ margin: '0 0 8px', fontWeight: 500 }}>{q.question_text}</p>
            {q.user_answer && <p style={{ margin: 0, fontSize: 13, color: '#94a3b8' }}><strong>Your answer:</strong> {q.user_answer}</p>}
            {q.ai_feedback && <p style={{ margin: '4px 0 0', fontSize: 13, color: '#94a3b8' }}><strong>AI feedback:</strong> {q.ai_feedback}</p>}
            {q.score != null && <p style={{ margin: '4px 0 0', fontSize: 13, color: '#94a3b8' }}><strong>Score:</strong> {q.score}</p>}
          </div>
        ))}

        <form onSubmit={handleAddQuestion} className="card" style={{ marginTop: 16 }}>
          <h4 style={{ margin: '0 0 8px' }}>Add a question</h4>
          <textarea
            value={questionText}
            onChange={e => setQuestionText(e.target.value)}
            placeholder="Question text..."
            style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }}
          />
          <button type="submit" className="primary-button" style={{ padding: '6px 12px', fontSize: 13 }}>
            <Send size={14} /> Add question
          </button>
        </form>

        {error && <p style={{ color: '#ef4444', marginTop: 16 }}>{error}</p>}
      </div>
    );
  }

  // --- List View ---
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ margin: 0 }}>Your sessions</h3>
        <button className="primary-button" onClick={() => setShowCreate(!showCreate)} style={{ padding: '6px 12px', fontSize: 13 }}>
          <Plus size={14} /> New session
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="card" style={{ marginBottom: 24, maxWidth: 480 }}>
          <h4 style={{ margin: '0 0 12px' }}>Create session</h4>
          <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title" style={inputStyle} />
          <input value={form.role_target} onChange={e => setForm({ ...form, role_target: e.target.value })} placeholder="Role target" style={inputStyle} />
          <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company" style={inputStyle} />
          <select value={form.mode} onChange={e => setForm({ ...form, mode: e.target.value })} style={inputStyle}>
            <option value="mock">Mock</option>
            <option value="real">Real (AI-assisted)</option>
          </select>
          <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Notes" style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" className="primary-button" style={{ padding: '6px 12px', fontSize: 13 }}>Create</button>
            <button type="button" onClick={() => setShowCreate(false)} style={{ background: '#334155', border: 'none', borderRadius: 6, padding: '6px 12px', color: '#f1f5f9', cursor: 'pointer', fontSize: 13 }}>Cancel</button>
          </div>
        </form>
      )}

      {sessions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <p style={{ color: '#94a3b8' }}>No sessions yet. Create one to get started.</p>
        </div>
      ) : (
        sessions.map(s => (
          <div
            key={s.id}
            className="card"
            onClick={() => onSelect(s.id)}
            style={{ marginBottom: 12, cursor: 'pointer', transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#1e293b')}
            onMouseLeave={e => (e.currentTarget.style.background = '')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>{s.title}</h4>
                <p style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>
                  {s.role_target} {s.company && `· ${s.company}`} · {s.mode} · <strong>{s.status}</strong>
                </p>
              </div>
              <span style={{ color: '#94a3b8', fontSize: 13 }}>{s.question_count} questions</span>
            </div>
          </div>
        ))
      )}

      {error && <p style={{ color: '#ef4444', marginTop: 16 }}>{error}</p>}
    </div>
  );
}