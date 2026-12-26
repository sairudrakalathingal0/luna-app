// src/pages/Landing.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Moon, Sparkles, ArrowRight, MessageCircle, Calendar, BookOpen, Shield } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50">
      {/* Nav */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 border-b border-luna-200 bg-white bg-opacity-70 backdrop-blur sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Moon className="w-8 h-8 text-luna-500" />
          <h1 className="text-2xl font-bold text-luna-700">Luna</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/login" className="px-5 py-2 text-luna-700 font-medium hover:text-luna-900 transition">Log In</Link>
          <Link to="/signup" className="px-5 py-2 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-semibold rounded-full hover:shadow-lg transition">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-12 py-24 md:py-36 text-center">
        <h2 className="text-5xl md:text-7xl font-bold text-luna-900 mb-6 leading-tight">
          Your Personal Companion<br />for Emotional <span className="text-transparent bg-clip-text bg-gradient-to-r from-luna-500 to-blush-400">Wellness</span>
        </h2>
        <p className="text-xl md:text-2xl text-luna-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            A private space to understand your emotions, track your wellness, and reflect through every stage of life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-full hover:shadow-xl transition transform hover:scale-105 text-lg">
            Start Your Journey <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/login"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-luna-300 text-luna-700 font-bold rounded-full hover:bg-luna-50 transition text-lg">
            Log In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-12 py-20 bg-white bg-opacity-60">
        <h3 className="text-4xl font-bold text-luna-900 mb-4 text-center">Everything You Need</h3>
        <p className="text-luna-600 text-center mb-14 max-w-xl mx-auto">A complete wellness toolkit designed specifically for women's health and emotional wellbeing.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { icon: MessageCircle, title: 'AI Chat Companion', desc: 'Talk to Luna anytime. An AI companion for reflecting on your day, with real helplines when you need a person.', color: 'luna', emoji: '🌙' },
            { icon: BookOpen, title: 'Private Journal', desc: 'A private space, tied to your login, to write freely about your emotions, thoughts, and daily experiences.', color: 'blush', emoji: '📖' },
            { icon: Calendar, title: 'Cycle Tracker', desc: 'Log your phases, symptoms, energy levels and understand your hormonal patterns over time.', color: 'luna', emoji: '🌸' },
            { icon: Heart, title: 'Mood Check-ins', desc: 'Quick daily mood logging with trend charts to visualize your emotional wellbeing over time.', color: 'blush', emoji: '💗' },
          ].map(({ icon: Icon, title, desc, color, emoji }) => (
            <div key={title}
              className={`p-7 bg-gradient-to-br from-${color}-50 to-white rounded-2xl border border-${color}-200 hover:shadow-lg transition`}>
              <div className="text-4xl mb-4">{emoji}</div>
              <h4 className="text-lg font-bold text-luna-900 mb-3">{title}</h4>
              <p className="text-luna-700 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Luna */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: '🔒', title: 'Privacy First', desc: 'Your journal is never sent to the AI. Chat messages are processed by Google Gemini. Delete your account and everything goes with it.' },
            { icon: '🧠', title: 'Cycle-Aware AI', desc: 'If you logged your cycle phase in the last 3 days, Luna can take it into account. It never guesses.' },
            { icon: '🌍', title: 'For Indian Women', desc: 'Built with Indian women in mind, including local crisis helplines such as Tele-MANAS (14416).' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="text-5xl mb-4">{icon}</div>
              <h4 className="text-xl font-bold text-luna-900 mb-3">{title}</h4>
              <p className="text-luna-700 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20 text-center bg-gradient-to-r from-luna-500 to-blush-400">
        <h3 className="text-4xl font-bold text-white mb-4">Ready to prioritize yourself?</h3>
        <p className="text-luna-100 mb-8 text-lg max-w-xl mx-auto">Join Luna and start your emotional wellness journey today. You deserve support that truly understands you.</p>
        <Link to="/signup"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-luna-700 font-bold rounded-full hover:shadow-xl transition transform hover:scale-105 text-lg">
          Get Started Free <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-luna-200 px-6 md:px-12 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-luna-500" />
            <span className="font-bold text-luna-700">Luna</span>
            <span className="text-luna-500 text-sm">— AI Wellness Companion for Women</span>
          </div>
          <p className="text-luna-500 text-sm">
            Mental health crisis? Call <strong>Emergency: 112</strong> | <strong>Tele-MANAS: 14416</strong> (India, 24/7)
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
