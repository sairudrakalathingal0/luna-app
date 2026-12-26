// src/pages/Journal.jsx
// Concepts: CRUD with API, pagination, optimistic updates

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { journalAPI } from '../utils/api';
import { Moon, ArrowLeft, Plus, Heart, Trash2, Loader } from 'lucide-react';

const moodEmojis = { happy:'😊', sad:'😢', anxious:'😰', calm:'😌', neutral:'😐', excited:'🤩', angry:'😤', grateful:'🙏' };
const moodColors = { happy:'from-yellow-50 to-yellow-100', sad:'from-blue-50 to-blue-100', anxious:'from-orange-50 to-orange-100', calm:'from-green-50 to-green-100', neutral:'from-gray-50 to-gray-100', excited:'from-pink-50 to-pink-100', angry:'from-red-50 to-red-100', grateful:'from-purple-50 to-purple-100' };

const Journal = () => {
  const [entries, setEntries]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [form, setForm] = useState({ title: '', mood: 'neutral', content: '' });

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const res = await journalAPI.getEntries({ limit: 20 });
      setEntries(res.data.entries);
    } catch (err) {
      console.error('Failed to load entries');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    setSaving(true);
    try {
      const res = await journalAPI.createEntry(form);
      setEntries([res.data.entry, ...entries]);
      setForm({ title: '', mood: 'neutral', content: '' });
      setShowForm(false);
    } catch (err) {
      alert('Failed to save entry. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await journalAPI.deleteEntry(id);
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
              <h1 className="text-xl font-bold text-luna-700">Luna Journal</h1>
            </div>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-semibold rounded-xl hover:shadow-lg transition text-sm">
            <Plus className="w-4 h-4" />
            New Entry
          </button>
        </div>
      </header>

      <main className="px-6 md:px-12 py-10 max-w-3xl mx-auto">
        {/* New Entry Form */}
        {showForm && (
          <div className="mb-10 p-7 bg-white rounded-2xl border-2 border-luna-300 shadow-lg animate-fade-in-up">
            <h2 className="text-2xl font-bold text-luna-900 mb-6">New Entry</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">Title</label>
                <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  placeholder="What's on your mind today?" required
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-3">How are you feeling?</label>
                <div className="grid grid-cols-4 gap-2 md:grid-cols-8">
                  {Object.entries(moodEmojis).map(([mood, emoji]) => (
                    <button key={mood} type="button" onClick={() => setForm({...form, mood})} title={mood}
                      className={`py-3 rounded-xl text-2xl transition ${form.mood === mood ? 'bg-luna-200 border-2 border-luna-500 scale-110' : 'bg-luna-50 border-2 border-luna-100 hover:bg-luna-100'}`}>
                      {emoji}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-luna-500 mt-1.5 text-center">Selected: {form.mood}</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">Your Thoughts</label>
                <textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})}
                  placeholder="This is your safe space. Write freely..." rows={5} required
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

        {/* Entries */}
        {loading ? (
          <div className="text-center py-20">
            <Loader className="w-8 h-8 text-luna-400 animate-spin mx-auto" />
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-14 h-14 text-luna-200 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-luna-900 mb-2">Start Your Journey</h3>
            <p className="text-luna-600 mb-8 max-w-sm mx-auto">Your journal is a private, safe space. Begin your first entry whenever you're ready.</p>
            <button onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition">
              <Plus className="w-4 h-4" />
              Create First Entry
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-luna-900">Your Entries ({entries.length})</h2>
            {entries.map((entry) => (
              <div key={entry._id}
                className={`p-6 bg-gradient-to-br ${moodColors[entry.mood] || 'from-luna-50 to-luna-100'} rounded-2xl border border-luna-200 hover:shadow-md transition`}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-luna-900">{entry.title}</h3>
                    <p className="text-xs text-luna-500 mt-0.5">
                      {new Date(entry.createdAt).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{moodEmojis[entry.mood]}</span>
                    <button onClick={() => handleDelete(entry._id)}
                      className="p-1.5 hover:bg-red-100 rounded-lg transition text-luna-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-luna-800 text-sm leading-relaxed whitespace-pre-wrap line-clamp-4">{entry.content}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Journal;
