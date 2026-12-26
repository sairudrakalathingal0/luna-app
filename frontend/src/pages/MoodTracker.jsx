// src/pages/MoodTracker.jsx
// Concepts: Data visualization with Recharts, quick form UX, trend analysis

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { moodAPI } from '../utils/api';
import { ArrowLeft, Moon, Loader, Heart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const moods = [
  { key: 'happy',       emoji: '😊', label: 'Happy',       color: '#f59e0b' },
  { key: 'excited',     emoji: '🤩', label: 'Excited',     color: '#ec4899' },
  { key: 'grateful',    emoji: '🙏', label: 'Grateful',    color: '#8b5cf6' },
  { key: 'calm',        emoji: '😌', label: 'Calm',        color: '#10b981' },
  { key: 'neutral',     emoji: '😐', label: 'Neutral',     color: '#6b7280' },
  { key: 'anxious',     emoji: '😰', label: 'Anxious',     color: '#f97316' },
  { key: 'overwhelmed', emoji: '😫', label: 'Overwhelmed', color: '#ef4444' },
  { key: 'sad',         emoji: '😢', label: 'Sad',         color: '#3b82f6' },
  { key: 'angry',       emoji: '😤', label: 'Angry',       color: '#dc2626' },
  { key: 'hopeful',     emoji: '🌟', label: 'Hopeful',     color: '#6366f1' },
];

const MoodTracker = () => {
  const [recentMoods, setRecentMoods] = useState([]);
  const [trends, setTrends]           = useState([]);
  const [loading, setLoading]         = useState(true);
  const [saving, setSaving]           = useState(false);
  const [form, setForm] = useState({ mood: '', score: 5, note: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [moodsRes, trendsRes] = await Promise.all([
        moodAPI.getMoods({ limit: 20 }),
        moodAPI.getTrends(),
      ]);
      setRecentMoods(moodsRes.data.moods);
      setTrends(trendsRes.data.trends.map(t => ({
        date: t._id.slice(5), // MM-DD format
        score: parseFloat(t.avgScore.toFixed(1)),
        mood: t.mostCommonMood,
      })));
    } catch (err) {
      console.error('Failed to load mood data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.mood) return;
    setSaving(true);
    try {
      await moodAPI.logMood(form);
      await loadData();
      setForm({ mood: '', score: 5, note: '' });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Failed to log mood.');
    } finally {
      setSaving(false);
    }
  };

  const moodEmojis = moods.reduce((acc, m) => { acc[m.key] = m.emoji; return acc; }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50">
      <header className="border-b border-luna-200 bg-white bg-opacity-70 backdrop-blur sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-luna-100 rounded-xl transition">
            <ArrowLeft className="w-5 h-5 text-luna-600" />
          </Link>
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-blush-400" />
            <h1 className="text-xl font-bold text-luna-700">Mood Tracker</h1>
          </div>
        </div>
      </header>

      <main className="px-6 md:px-12 py-10 max-w-3xl mx-auto">
        {/* Quick Check-in */}
        <section className="mb-10 p-7 bg-white rounded-2xl border-2 border-luna-200 shadow-sm">
          <h2 className="text-xl font-bold text-luna-900 mb-5">How are you feeling right now?</h2>

          {saved && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium text-center">
              ✓ Mood logged! Keep tracking your wellness 🌙
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Mood Grid */}
            <div className="grid grid-cols-5 gap-2">
              {moods.map(({ key, emoji, label }) => (
                <button key={key} type="button" onClick={() => setForm({...form, mood: key})}
                  title={label}
                  className={`flex flex-col items-center py-3 px-2 rounded-xl transition ${
                    form.mood === key
                      ? 'bg-luna-100 border-2 border-luna-500 scale-105'
                      : 'bg-luna-50 border-2 border-transparent hover:border-luna-200'
                  }`}>
                  <span className="text-2xl mb-1">{emoji}</span>
                  <span className="text-xs text-luna-600 font-medium">{label}</span>
                </button>
              ))}
            </div>

            {form.mood && (
              <>
                {/* Score */}
                <div>
                  <label className="block text-sm font-semibold text-luna-900 mb-2">
                    Intensity: <span className="text-luna-500">{form.score}/10</span>
                  </label>
                  <input type="range" min="1" max="10" value={form.score}
                    onChange={e => setForm({...form, score: parseInt(e.target.value)})}
                    className="w-full accent-luna-500" />
                </div>

                {/* Note */}
                <div>
                  <label className="block text-sm font-semibold text-luna-900 mb-2">Add a note (optional)</label>
                  <input type="text" value={form.note} onChange={e => setForm({...form, note: e.target.value})}
                    placeholder="What's contributing to this feeling?"
                    className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition text-sm" />
                </div>

                <button type="submit" disabled={saving}
                  className="w-full py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2">
                  {saving ? <><Loader className="w-4 h-4 animate-spin" /> Saving...</> : `Log "${form.mood}" mood`}
                </button>
              </>
            )}
          </form>
        </section>

        {/* Mood Trend Chart */}
        {trends.length > 1 && (
          <section className="mb-10 p-7 bg-white rounded-2xl border border-luna-200 shadow-sm">
            <h2 className="text-xl font-bold text-luna-900 mb-5">Your 30-Day Mood Trend</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8e0ff" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#7c3aed' }} />
                <YAxis domain={[1, 10]} tick={{ fontSize: 11, fill: '#7c3aed' }} />
                <Tooltip
                  contentStyle={{ background: 'white', border: '1px solid #d8c9ff', borderRadius: '12px' }}
                  formatter={(val) => [val, 'Mood Score']}
                />
                <Line type="monotone" dataKey="score" stroke="#7c3aed" strokeWidth={2.5}
                  dot={{ fill: '#7c3aed', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </section>
        )}

        {/* Recent Moods */}
        {loading ? (
          <div className="text-center py-10"><Loader className="w-8 h-8 text-luna-400 animate-spin mx-auto" /></div>
        ) : recentMoods.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-luna-900 mb-5">Recent Check-ins</h2>
            <div className="space-y-3">
              {recentMoods.map((entry) => (
                <div key={entry._id}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-luna-200 hover:shadow-sm transition">
                  <span className="text-3xl">{moodEmojis[entry.mood] || '😐'}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-luna-900 capitalize">{entry.mood}</p>
                    {entry.note && <p className="text-xs text-luna-600 mt-0.5">{entry.note}</p>}
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-luna-600">{entry.score}/10</span>
                    <p className="text-xs text-luna-400 mt-0.5">
                      {new Date(entry.createdAt).toLocaleDateString('en-US', { month:'short', day:'numeric' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default MoodTracker;
