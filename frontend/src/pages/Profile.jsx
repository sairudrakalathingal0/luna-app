// src/pages/Profile.jsx
// Concepts: Form state, API PUT requests, account management

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../utils/api';
import { ArrowLeft, Moon, User, Lock, Trash2, Save, Loader } from 'lucide-react';

const Profile = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    cycleLength: user?.cycleLength || 28,
    periodLength: user?.periodLength || 5,
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '', newPassword: '', confirmPassword: ''
  });

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const res = await userAPI.updateProfile(profileForm);
      updateUser(res.data.user);
      setMessage('Profile updated successfully! ✓');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      await userAPI.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setMessage('Password changed successfully! ✓');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to change password.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('⚠️ This will permanently delete your account and ALL data. This cannot be undone. Are you sure?')) return;
    if (!window.confirm('Last chance — delete everything?')) return;
    try {
      await userAPI.deleteAccount();
      await logout();
      navigate('/');
    } catch (err) {
      alert('Failed to delete account. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50">
      <header className="border-b border-luna-200 bg-white bg-opacity-70 backdrop-blur sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-luna-100 rounded-xl transition">
            <ArrowLeft className="w-5 h-5 text-luna-600" />
          </Link>
          <div className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-luna-500" />
            <h1 className="text-xl font-bold text-luna-700">Profile Settings</h1>
          </div>
        </div>
      </header>

      <main className="px-6 md:px-12 py-10 max-w-2xl mx-auto">
        {/* User Card */}
        <div className="mb-8 p-6 bg-gradient-to-r from-luna-500 to-blush-400 rounded-2xl text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-3xl">
              🌙
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-luna-100 text-sm">{user?.email}</p>
              <p className="text-luna-100 text-xs mt-1">
                Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month:'long', year:'numeric' }) : 'recently'}
              </p>
            </div>
          </div>
        </div>

        {/* Tab Nav */}
        <div className="flex gap-2 mb-8 bg-white rounded-xl p-1.5 border border-luna-200">
          {[
            { key: 'profile', icon: User, label: 'Profile' },
            { key: 'password', icon: Lock, label: 'Password' },
            { key: 'danger', icon: Trash2, label: 'Account' },
          ].map(({ key, icon: Icon, label }) => (
            <button key={key} onClick={() => { setTab(key); setMessage(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition ${
                tab === key ? 'bg-luna-500 text-white' : 'text-luna-600 hover:bg-luna-50'
              }`}>
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Feedback Message */}
        {message && (
          <div className={`mb-5 p-3 rounded-xl text-sm font-medium ${
            message.includes('✓') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {message}
          </div>
        )}

        {/* Profile Tab */}
        {tab === 'profile' && (
          <form onSubmit={handleProfileSave} className="space-y-5 bg-white p-7 rounded-2xl border border-luna-200">
            <h3 className="text-lg font-bold text-luna-900">Edit Profile</h3>
            <div>
              <label className="block text-sm font-semibold text-luna-900 mb-2">Full Name</label>
              <input type="text" value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-luna-900 mb-2">Bio (optional)</label>
              <textarea value={profileForm.bio} onChange={e => setProfileForm({...profileForm, bio: e.target.value})}
                placeholder="Tell Luna a bit about yourself..." rows={3}
                className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">Cycle Length (days)</label>
                <input type="number" min="21" max="45" value={profileForm.cycleLength}
                  onChange={e => setProfileForm({...profileForm, cycleLength: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">Period Length (days)</label>
                <input type="number" min="2" max="10" value={profileForm.periodLength}
                  onChange={e => setProfileForm({...profileForm, periodLength: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition" />
              </div>
            </div>
            <button type="submit" disabled={saving}
              className="w-full py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2">
              {saving ? <><Loader className="w-4 h-4 animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Changes</>}
            </button>
          </form>
        )}

        {/* Password Tab */}
        {tab === 'password' && (
          <form onSubmit={handlePasswordChange} className="space-y-5 bg-white p-7 rounded-2xl border border-luna-200">
            <h3 className="text-lg font-bold text-luna-900">Change Password</h3>
            {['currentPassword', 'newPassword', 'confirmPassword'].map((field) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-luna-900 mb-2 capitalize">
                  {field.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                </label>
                <input type="password" value={passwordForm[field]}
                  onChange={e => setPasswordForm({...passwordForm, [field]: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition" />
              </div>
            ))}
            <button type="submit" disabled={saving}
              className="w-full py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2">
              {saving ? <><Loader className="w-4 h-4 animate-spin" /> Updating...</> : 'Change Password'}
            </button>
          </form>
        )}

        {/* Danger Zone Tab */}
        {tab === 'danger' && (
          <div className="bg-white p-7 rounded-2xl border-2 border-red-200">
            <h3 className="text-lg font-bold text-red-700 mb-2">Danger Zone</h3>
            <p className="text-sm text-luna-700 mb-6">
              Deleting your account is permanent and cannot be undone. All your journal entries, cycle data, mood logs, and chat history will be permanently deleted.
            </p>
            <button onClick={handleDeleteAccount}
              className="flex items-center gap-2 px-5 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition">
              <Trash2 className="w-4 h-4" />
              Delete My Account Permanently
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Profile;
