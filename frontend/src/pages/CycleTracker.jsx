// src/pages/CycleTracker.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cycleAPI } from '../utils/api';
import { Moon, ArrowLeft, Plus, Info, Loader, Trash2 } from 'lucide-react';

const phases = {
  menstrual:  { name: 'Menstrual',  color: 'from-red-50 to-red-100',     border: 'border-red-200',    desc: 'Rest, self-care, light movement' },
  follicular: { name: 'Follicular', color: 'from-green-50 to-green-100', border: 'border-green-200',  desc: 'Energy rising, great for new projects' },
  ovulation:  { name: 'Ovulation',  color: 'from-yellow-50 to-yellow-100', border: 'border-yellow-200', desc: 'Peak energy, communication, confidence' },
  luteal:     { name: 'Luteal',     color: 'from-purple-50 to-purple-100', border: 'border-purple-200',desc: 'Inward focus, completion, self-care' },
};

const commonSymptoms = ['Cramps','Bloating','Fatigue','Headache','Mood Swings','Acne','Appetite Changes','Sleep Issues','Back Pain','Nausea'];
const flowOptions = ['none','light','medium','heavy','spotting'];

const CycleTracker = () => {
  const [entries, setEntries]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [form, setForm] = useState({
    phase: 'follicular', symptoms: [], energyLevel: 5,
    mood: '', flowIntensity: 'none', notes: ''
  });

  useEffect(() => { loadEntries(); }, []);

  const loadEntries = async () => {
    try {
      const res = await cycleAPI.getEntries({ limit: 30 });
      setEntries(res.data.entries);
    } catch (err) {
      console.error('Failed to load cycle data');
    } finally {
      setLoading(false);
    }
  };

  const handleSymptomToggle = (symptom) => {
    setForm(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await cycleAPI.createEntry(form);
      // If entry exists for today, it updates; reload to get fresh data
      await loadEntries();
      setForm({ phase: 'follicular', symptoms: [], energyLevel: 5, mood: '', flowIntensity: 'none', notes: '' });
      setShowForm(false);
    } catch (err) {
      alert('Failed to save entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await cycleAPI.deleteEntry(id);
      setEntries(entries.filter(e => e._id !== id));
    } catch (err) {
      alert('Failed to delete entry.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50">
      <header className="border-b border-luna-200 bg-white bg-opacity-70 backdrop-blur sticky top-0 z-10">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="p-2 hover:bg-luna-100 rounded-xl transition">
              <ArrowLeft className="w-5 h-5 text-luna-600" />
            </Link>
            <div className="flex items-center gap-2">
              <Moon className="w-7 h-7 text-luna-500" />
              <h1 className="text-xl font-bold text-luna-700">Cycle Tracker</h1>
            </div>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-semibold rounded-xl hover:shadow-lg transition text-sm">
            <Plus className="w-4 h-4" />
            Log Today
          </button>
        </div>
      </header>

      <main className="px-6 md:px-12 py-10 max-w-3xl mx-auto">
        {/* Phase Info */}
        <div className="mb-8 p-5 bg-white rounded-2xl border border-luna-200 shadow-sm">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-luna-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-luna-900 mb-2">Your Cycle Phases</h3>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(phases).map(([key, { name, desc }]) => (
                  <div key={key} className="text-xs text-luna-700">
                    <span className="font-semibold">{name}:</span> {desc}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Log Form */}
        {showForm && (
          <div className="mb-10 p-7 bg-white rounded-2xl border-2 border-luna-300 shadow-lg animate-fade-in-up">
            <h2 className="text-2xl font-bold text-luna-900 mb-6">Log Today</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Phase Selector */}
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-3">Cycle Phase</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(phases).map(([key, { name, color, border }]) => (
                    <button key={key} type="button" onClick={() => setForm({...form, phase: key})}
                      className={`py-3 px-3 rounded-xl font-semibold text-sm transition ${
                        form.phase === key
                          ? `bg-gradient-to-br ${color} border-2 ${border} shadow-sm`
                          : 'bg-gray-50 border-2 border-gray-200 hover:bg-gray-100'
                      }`}>
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flow Intensity */}
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-3">Flow Intensity</label>
                <div className="flex gap-2 flex-wrap">
                  {flowOptions.map(flow => (
                    <button key={flow} type="button" onClick={() => setForm({...form, flowIntensity: flow})}
                      className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition ${
                        form.flowIntensity === flow
                          ? 'bg-luna-500 text-white border-2 border-luna-600'
                          : 'bg-luna-50 text-luna-700 border-2 border-luna-200 hover:bg-luna-100'
                      }`}>
                      {flow}
                    </button>
                  ))}
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-3">Symptoms</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {commonSymptoms.map(symptom => (
                    <button key={symptom} type="button" onClick={() => handleSymptomToggle(symptom)}
                      className={`py-2 px-3 rounded-xl text-xs font-medium transition text-left ${
                        form.symptoms.includes(symptom)
                          ? 'bg-luna-500 text-white'
                          : 'bg-luna-50 text-luna-700 border border-luna-200 hover:bg-luna-100'
                      }`}>
                      {symptom}
                    </button>
                  ))}
                </div>
              </div>

              {/* Energy Level */}
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-3">
                  Energy Level: <span className="text-luna-500">{form.energyLevel}/10</span>
                </label>
                <input type="range" min="1" max="10" value={form.energyLevel}
                  onChange={e => setForm({...form, energyLevel: parseInt(e.target.value)})}
                  className="w-full accent-luna-500" />
                <div className="flex justify-between text-xs text-luna-400 mt-1">
                  <span>Low 🥱</span><span>High ⚡</span>
                </div>
              </div>

              {/* Mood */}
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">Mood</label>
                <input type="text" value={form.mood} onChange={e => setForm({...form, mood: e.target.value})}
                  placeholder="e.g., Happy, Calm, Anxious..."
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition" />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">Notes</label>
                <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}
                  placeholder="Any additional observations..." rows={3}
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition resize-none" />
              </div>

              <div className="flex gap-3">
                <button type="submit" disabled={saving}
                  className="flex-1 py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2">
                  {saving ? <><Loader className="w-4 h-4 animate-spin" /> Saving...</> : 'Save Entry'}
                </button>
                <button type="button" onClick={() => setShowForm(false)}
                  className="flex-1 py-3 border-2 border-luna-300 text-luna-700 font-bold rounded-xl hover:bg-luna-50 transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Entries List */}
        {loading ? (
          <div className="text-center py-20"><Loader className="w-8 h-8 text-luna-400 animate-spin mx-auto" /></div>
        ) : entries.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🌙</div>
            <h3 className="text-2xl font-bold text-luna-900 mb-2">Start Tracking</h3>
            <p className="text-luna-600 mb-8 max-w-sm mx-auto">Begin logging your cycle to understand your patterns and wellbeing.</p>
            <button onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition">
              <Plus className="w-4 h-4" />
              Log First Day
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-luna-900">Cycle Log ({entries.length} days)</h2>
            {entries.map((entry) => {
              const phaseInfo = phases[entry.phase] || phases.follicular;
              return (
                <div key={entry._id}
                  className={`p-5 bg-gradient-to-r ${phaseInfo.color} rounded-2xl border-2 ${phaseInfo.border} hover:shadow-md transition`}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-luna-900">{phaseInfo.name} Phase</h3>
                      <p className="text-xs text-luna-600">
                        {new Date(entry.date).toLocaleDateString('en-US', { weekday:'short', month:'long', day:'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-luna-700 text-sm">⚡ {entry.energyLevel}/10</span>
                      <button onClick={() => handleDelete(entry._id)}
                        className="p-1 hover:bg-white hover:bg-opacity-60 rounded-lg transition text-luna-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {entry.flowIntensity && entry.flowIntensity !== 'none' && (
                    <p className="text-xs text-luna-700 mb-2">Flow: <span className="font-semibold capitalize">{entry.flowIntensity}</span></p>
                  )}
                  {entry.mood && <p className="text-xs text-luna-700 mb-2">Mood: <span className="font-semibold">{entry.mood}</span></p>}
                  {entry.symptoms.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {entry.symptoms.map(s => (
                        <span key={s} className="px-2 py-0.5 bg-white bg-opacity-60 text-luna-700 text-xs font-medium rounded-full">{s}</span>
                      ))}
                    </div>
                  )}
                  {entry.notes && (
                    <p className="text-luna-800 text-xs mt-2 p-2 bg-white bg-opacity-40 rounded-lg">{entry.notes}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default CycleTracker;
