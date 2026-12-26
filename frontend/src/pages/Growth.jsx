// src/pages/Growth.jsx
// Admin-only product metrics. Counts only, never personal data.

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { growthAPI } from '../utils/api';

const percent = (value) => (value === null ? 'n/a' : `${value}%`);

const Growth = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    growthAPI.get()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.status === 403 ? 'This page is for admins only.' : 'Could not load growth metrics.'));
  }, []);

  const steps = data && [
    { label: 'Signed up', value: data.totals.signups, of: data.totals.signups },
    { label: 'Finished onboarding', value: data.totals.onboarded, of: data.totals.signups },
    { label: 'Activated in week 1', value: data.totals.activated, of: data.totals.signups },
    { label: 'Came back in week 2', value: data.totals.retained, of: data.totals.retentionEligible },
  ];

  return (
    <div className="min-h-screen bg-luna-50">
      <header className="border-b border-luna-200 bg-white px-6 py-4 flex items-center gap-4">
        <Link to="/dashboard" aria-label="Back to dashboard" className="p-2 hover:bg-luna-100 rounded-xl transition">
          <ArrowLeft className="w-5 h-5 text-luna-600" />
        </Link>
        <h1 className="text-xl font-bold text-luna-700">Growth</h1>
      </header>

      <main className="px-6 py-10 max-w-4xl mx-auto space-y-8">
        {error && <p role="alert" className="p-4 bg-white border border-luna-200 rounded-xl text-luna-900">{error}</p>}
        {!data && !error && <p className="text-luna-600">Loading...</p>}

        {data && (
          <>
            {data.synthetic && (
              <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-900">
                <strong>Demo data.</strong> These numbers are made up to show how the page works. They are not real users.
              </p>
            )}

            <section className="bg-white border border-luna-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-luna-900 mb-5">From signup to habit</h2>
              <div className="space-y-4">
                {steps.map(({ label, value, of }) => {
                  const share = of ? Math.round((value / of) * 100) : 0;
                  return (
                    <div key={label}>
                      <div className="flex justify-between text-sm text-luna-900 mb-1">
                        <span>{label}</span>
                        <span className="font-semibold">{value} of {of} ({of ? `${share}%` : 'n/a'})</span>
                      </div>
                      <div className="h-3 bg-luna-100 rounded-full overflow-hidden">
                        <div className="h-full bg-luna-500 rounded-full" style={{ width: `${share}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-luna-600 mt-5">
                Activated means a journal entry, mood, cycle log or chat in the first 7 days. Week 2 only counts people who joined at least 14 days ago.
              </p>
            </section>

            <section className="bg-white border border-luna-200 rounded-2xl p-6 overflow-x-auto">
              <h2 className="text-xl font-bold text-luna-900 mb-4">By channel</h2>
              <table className="w-full text-sm text-left text-luna-900">
                <thead>
                  <tr className="border-b border-luna-200">
                    <th className="py-2 pr-4">Source</th>
                    <th className="py-2 pr-4 text-right">Signups</th>
                    <th className="py-2 pr-4 text-right">Activated</th>
                    <th className="py-2 text-right">Week 2 retention</th>
                  </tr>
                </thead>
                <tbody>
                  {data.channels.map((c) => (
                    <tr key={c.source} className="border-b border-luna-100">
                      <td className="py-2 pr-4 font-semibold">{c.source}</td>
                      <td className="py-2 pr-4 text-right">{c.signups}</td>
                      <td className="py-2 pr-4 text-right">{percent(c.activationRate)}</td>
                      <td className="py-2 text-right">{percent(c.retentionRate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {data.hidden.signups > 0 && (
                <p className="text-xs text-luna-600 mt-4">
                  {data.hidden.signups} signups came from channels with fewer than {data.hidden.minGroup} people. Those channels are hidden so nobody can be singled out.
                </p>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Growth;
