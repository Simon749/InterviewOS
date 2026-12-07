import { useEffect, useState } from 'react';
import { Save, Settings as SettingsIcon } from 'lucide-react';
import { getSettings, updateSettings, type SettingsOut } from '../lib/api';

export default function SettingsView() {
  const [settings, setSettings] = useState<SettingsOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    getSettings()
      .then(setSettings)
      .catch(() => setError('Failed to load settings'))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (field: keyof SettingsOut, value: string) => {
    if (!settings) return;
    setSettings({ ...settings, [field]: value });
    setSuccess(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setError(null);
    setSuccess(false);
    try {
      const updated = await updateSettings({
        ai_mode: settings.ai_mode,
        ollama_base_url: settings.ollama_base_url,
        ollama_model: settings.ollama_model,
        default_role: settings.default_role,
      });
      setSettings(updated);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '8px 12px', marginBottom: 16,
    background: '#1e293b', border: '1px solid #334155', borderRadius: 6,
    color: '#f1f5f9', fontSize: 14,
  };

  if (loading) return <div style={{ padding: 48, textAlign: 'center' }}>Loading settings...</div>;
  if (!settings) return <div style={{ padding: 48, textAlign: 'center', color: '#ef4444' }}>{error || 'Settings unavailable'}</div>;

  return (
    <form onSubmit={handleSave} className="card" style={{ maxWidth: 560 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <div className="card-icon purple" style={{ margin: 0 }}><SettingsIcon size={20} /></div>
        <h3 style={{ margin: 0 }}>Settings</h3>
      </div>

      <label style={{ display: 'block', marginBottom: 4, fontSize: 13, color: '#94a3b8' }}>AI Mode</label>
      <select value={settings.ai_mode} onChange={e => handleChange('ai_mode', e.target.value)} style={inputStyle}>
        <option value="hybrid">Hybrid (local-first, cloud opt-in)</option>
        <option value="local">Local only (Ollama)</option>
        <option value="cloud">Cloud only</option>
      </select>

      <label style={{ display: 'block', marginBottom: 4, fontSize: 13, color: '#94a3b8' }}>Ollama Base URL</label>
      <input value={settings.ollama_base_url} onChange={e => handleChange('ollama_base_url', e.target.value)} style={inputStyle} />

      <label style={{ display: 'block', marginBottom: 4, fontSize: 13, color: '#94a3b8' }}>Ollama Model</label>
      <input value={settings.ollama_model} onChange={e => handleChange('ollama_model', e.target.value)} style={inputStyle} />

      <label style={{ display: 'block', marginBottom: 4, fontSize: 13, color: '#94a3b8' }}>Default Role</label>
      <input value={settings.default_role} onChange={e => handleChange('default_role', e.target.value)} style={inputStyle} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button type="submit" className="primary-button" disabled={saving} style={{ padding: '8px 16px', opacity: saving ? 0.6 : 1 }}>
          <Save size={14} /> {saving ? 'Saving...' : 'Save settings'}
        </button>
        {success && <span style={{ color: '#4ade80', fontSize: 13 }}>Saved</span>}
      </div>

      {error && <p style={{ color: '#ef4444', marginTop: 16, fontSize: 13 }}>{error}</p>}
    </form>
  );
}