import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const navigate                = useNavigate();
  const { register }            = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 7) {
      setError('Password must be at least 7 characters');
      return;
    }

    setLoading(true);

    const result = await register(name, email, password);

    if (result.success) {
      navigate('/onboarding');
    } else {
      setError(result.message);
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight:'100vh', background:'#f5f0ff', display:'flex', flexDirection:'column' }}>
      
      {/* Header */}
      <div style={{ padding:'20px 24px', borderBottom:'1px solid #d8c9ff', background:'white', display:'flex', alignItems:'center', gap:'8px' }}>
        <Moon size={28} color="#7c3aed" />
        <span style={{ fontSize:'22px', fontWeight:'bold', color:'#5b21b6' }}>Luna</span>
      </div>

      {/* Form */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 20px' }}>
        <div style={{ width:'100%', maxWidth:'420px', background:'white', borderRadius:'20px', padding:'40px', boxShadow:'0 8px 32px rgba(124,58,237,0.15)', border:'1px solid #ede5ff' }}>
          
          <h2 style={{ fontSize:'30px', fontWeight:'bold', color:'#2e1065', marginBottom:'4px' }}>Join Luna</h2>
          <p style={{ color:'#7c3aed', marginBottom:'28px', fontSize:'15px' }}>Start your wellness journey today</p>

          {/* Error Box */}
          {error && (
            <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:'12px', padding:'14px 16px', marginBottom:'20px', color:'#dc2626', fontSize:'14px', fontWeight:'500' }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            
            {/* Name */}
            <div style={{ marginBottom:'18px' }}>
              <label style={{ display:'block', fontSize:'13px', fontWeight:'700', color:'#2e1065', marginBottom:'8px' }}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your Name"
                required
                style={{ width:'100%', padding:'13px 16px', border:'2px solid #d8c9ff', borderRadius:'12px', fontSize:'15px', outline:'none', boxSizing:'border-box', fontFamily:'inherit' }}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom:'18px' }}>
              <label style={{ display:'block', fontSize:'13px', fontWeight:'700', color:'#2e1065', marginBottom:'8px' }}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={{ width:'100%', padding:'13px 16px', border:'2px solid #d8c9ff', borderRadius:'12px', fontSize:'15px', outline:'none', boxSizing:'border-box', fontFamily:'inherit' }}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom:'18px' }}>
              <label style={{ display:'block', fontSize:'13px', fontWeight:'700', color:'#2e1065', marginBottom:'8px' }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Min 7 chars, e.g. Luna@2024"
                required
                style={{ width:'100%', padding:'13px 16px', border:'2px solid #d8c9ff', borderRadius:'12px', fontSize:'15px', outline:'none', boxSizing:'border-box', fontFamily:'inherit' }}
              />
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom:'26px' }}>
              <label style={{ display:'block', fontSize:'13px', fontWeight:'700', color:'#2e1065', marginBottom:'8px' }}>Confirm Password</label>
              <input
                type="password"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="••••••••"
                required
                style={{ width:'100%', padding:'13px 16px', border:'2px solid #d8c9ff', borderRadius:'12px', fontSize:'15px', outline:'none', boxSizing:'border-box', fontFamily:'inherit' }}
              />
              {password && confirm && (
                <p style={{ marginTop:'6px', fontSize:'12px', fontWeight:'600', color: password === confirm ? '#16a34a' : '#dc2626' }}>
                  {password === confirm ? '✓ Passwords match' : '✗ Passwords do not match'}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              style={{ width:'100%', padding:'15px', background: loading ? '#a78bfa' : 'linear-gradient(135deg, #7c3aed, #ff6b9d)', color:'white', fontWeight:'bold', fontSize:'16px', border:'none', borderRadius:'12px', cursor: loading ? 'not-allowed' : 'pointer', transition:'all 0.2s', fontFamily:'inherit' }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          <div style={{ textAlign:'center', marginTop:'24px', paddingTop:'20px', borderTop:'1px solid #ede5ff' }}>
            <span style={{ color:'#6d28d9', fontSize:'14px' }}>Already have an account? </span>
            <Link to="/login" style={{ color:'#7c3aed', fontWeight:'700', fontSize:'14px' }}>Log In</Link>
          </div>

          <div style={{ textAlign:'center', marginTop:'16px' }}>
            <Link to="/" style={{ color:'#9468ff', fontSize:'13px' }}>← Back to Home</Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Signup;