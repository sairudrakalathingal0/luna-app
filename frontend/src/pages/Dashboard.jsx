import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Moon,
  LogOut,
  Sparkles,
  BookOpen,
  Calendar,
  MessageCircle,
  Heart,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../utils/api';
import SymptomCards from '../components/SymptomCards';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    journalEntries: 0,
    cycleDaysTracked: 0,
    moodCheckIns: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    if (!user.onboardingCompleted) {
      navigate('/onboarding');
      return;
    }

    userAPI.getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(() => console.error('Failed to load stats'));
  }, [user, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f5f0ff',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <Moon size={48} color="#7c3aed" />
          <p style={{ color: '#7c3aed', fontWeight: '600', marginTop: '12px' }}>
            Loading...
          </p>
        </div>
      </div>
    );
  }

  const tools = [
    {
      to: '/journal',
      icon: <BookOpen size={38} />,
      label: 'Journal',
      desc: 'Write freely about your feelings, thoughts, and daily reflections.',
      color: '#7c3aed',
    },
    {
      to: '/tracker',
      icon: <Calendar size={38} />,
      label: 'Cycle Tracker',
      desc: 'Log and understand your hormonal cycle patterns.',
      color: '#ff6b9d',
    },
    {
      to: '/chat',
      icon: <MessageCircle size={38} />,
      label: 'Wellness Chat',
      desc: 'Talk through your feelings and get gentle emotional support.',
      color: '#7c3aed',
    },
    {
      to: '/mood',
      icon: <Heart size={38} />,
      label: 'Mood Check-in',
      desc: 'Quick daily mood logging to track emotional trends.',
      color: '#ff6b9d',
    },
  ];

  if (user.role === 'admin') {
    tools.push({
      to: '/growth',
      icon: <Sparkles size={38} />,
      label: 'Growth',
      desc: 'Signups, activation and retention, as counts only.',
      color: '#7c3aed',
    });
  }

  const overviewCards = [
    {
      icon: <BookOpen size={34} />,
      label: 'Journal Entries',
      value: stats.journalEntries,
    },
    {
      icon: <Calendar size={34} />,
      label: 'Cycle Days Tracked',
      value: stats.cycleDaysTracked,
    },
    {
      icon: <Heart size={34} />,
      label: 'Mood Check-ins',
      value: stats.moodCheckIns,
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f5f0ff',
        fontFamily: 'sans-serif',
      }}
    >
      <header
        style={{
          background: 'white',
          borderBottom: '1px solid #d8c9ff',
          padding: '16px clamp(20px, 4vw, 64px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Moon size={28} color="#7c3aed" />
          <span
            style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#5b21b6',
            }}
          >
            Luna
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link
          to="/profile"
          style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6d28d9', fontWeight: '600', fontSize: '14px' }}
        >
          <User size={16} />
          Profile
        </Link>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            background: 'white',
            border: '1px solid #d8c9ff',
            borderRadius: '10px',
            color: '#6d28d9',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px',
          }}
        >
          <LogOut size={16} />
          Log Out
        </button>
        </div>
      </header>

      <main
        style={{
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '40px clamp(20px, 5vw, 72px)',
        }}
      >
        <section
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #ff6b9d)',
            borderRadius: '24px',
            padding: 'clamp(28px, 4vw, 48px)',
            color: 'white',
            marginBottom: '36px',
            boxShadow: '0 12px 36px rgba(124,58,237,0.28)',
            width: '100%',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(30px, 4vw, 52px)',
              fontWeight: 'bold',
              marginBottom: '10px',
              lineHeight: '1.1',
            }}
          >
            Welcome back, {user.name?.split(' ')[0]}! 🌙
          </h2>

          <p
            style={{
              opacity: 0.95,
              fontSize: '18px',
              marginBottom: '18px',
              maxWidth: '720px',
              lineHeight: '1.6',
            }}
          >
            Your wellness space is ready. Take a moment to check in with
            yourself today.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '15px',
              opacity: 0.9,
            }}
          >
            <Sparkles size={16} />
            Personalized based on your selected concerns and symptoms
          </div>
        </section>

        {user?.wellnessTriggers?.length > 0 && (
          <section
            style={{
              background: 'white',
              border: '1px solid #d8c9ff',
              borderRadius: '24px',
              padding: '28px',
              marginBottom: '36px',
              boxShadow: '0 10px 30px rgba(124,58,237,0.08)',
            }}
          >
            <h2
              style={{
                color: '#2e1065',
                fontSize: '26px',
                fontWeight: '800',
                marginBottom: '8px',
              }}
            >
              Your Personalized Wellness Focus
            </h2>

            <p
              style={{
                color: '#6d28d9',
                marginBottom: '20px',
                lineHeight: '1.6',
              }}
            >
              Your dashboard is personalized based on your selected wellness
              concerns and symptoms.
            </p>

            <div>
              <h3
                style={{
                  color: '#4c1d95',
                  fontWeight: '700',
                  marginBottom: '12px',
                }}
              >
                Selected life-stage concerns
              </h3>

              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                {user.wellnessTriggers.map((trigger) => (
                  <span
                    key={trigger.key}
                    style={{
                      background: '#ede5ff',
                      color: '#5b21b6',
                      padding: '10px 15px',
                      borderRadius: '999px',
                      fontSize: '14px',
                      fontWeight: '700',
                    }}
                  >
                    {trigger.label}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        <section style={{ marginBottom: '40px' }}>
          <h3
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#2e1065',
              marginBottom: '18px',
            }}
          >
            Wellness Overview
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '24px',
              width: '100%',
            }}
          >
            {overviewCards.map((card) => (
              <div
                key={card.label}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '28px',
                  textAlign: 'center',
                  border: '1px solid #ede5ff',
                  boxShadow: '0 4px 14px rgba(124,58,237,0.08)',
                }}
              >
                <div
                  style={{
                    color: '#7c3aed',
                    marginBottom: '12px',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  {card.icon}
                </div>

                <div
                  style={{
                    fontSize: '34px',
                    fontWeight: 'bold',
                    color: '#2e1065',
                    marginBottom: '4px',
                  }}
                >
                  {card.value}
                </div>

                <div
                  style={{
                    fontSize: '14px',
                    color: '#7c3aed',
                    fontWeight: '600',
                  }}
                >
                  {card.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h3
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#2e1065',
              marginBottom: '18px',
            }}
          >
            Wellness Tools
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px',
              width: '100%',
            }}
          >
            {tools.map(({ to, icon, label, desc, color }) => (
              <Link key={to} to={to} style={{ textDecoration: 'none' }}>
                <div
                  style={{
                    background: 'white',
                    borderRadius: '22px',
                    padding: '30px',
                    border: '2px solid #ede5ff',
                    boxShadow: '0 4px 14px rgba(124,58,237,0.08)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    minHeight: '220px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 10px 28px rgba(124,58,237,0.18)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 4px 14px rgba(124,58,237,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ color, marginBottom: '18px' }}>{icon}</div>

                  <h4
                    style={{
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: '#2e1065',
                      marginBottom: '10px',
                    }}
                  >
                    {label}
                  </h4>

                  <p
                    style={{
                      fontSize: '15px',
                      color: '#6d28d9',
                      lineHeight: '1.6',
                      marginBottom: '18px',
                    }}
                  >
                    {desc}
                  </p>

                  <span
                    style={{
                      fontSize: '14px',
                      fontWeight: '700',
                      color,
                    }}
                  >
                    Open {label} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <SymptomCards symptoms={user?.symptoms || []} />
      </main>
    </div>
  );
};

export default Dashboard;