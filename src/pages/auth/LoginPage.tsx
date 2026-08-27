import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, BarChart3, ShieldCheck, PackageOpen, ChevronDown } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';

const DEMO_ACCOUNTS = [
  { role: 'admin' as const,   label: 'Admin',   email: 'admin@bizmanager.vn',    password: 'admin123',   color: '#6D28D9', bg: '#F5F3FF', border: '#C4B5FD', emoji: '👑' },
  { role: 'manager' as const, label: 'Manager', email: 'minhanh@bizmanager.vn',  password: 'manager123', color: '#0369A1', bg: '#EFF6FF', border: '#BFDBFE', emoji: '💼' },
  { role: 'staff' as const,   label: 'Staff',   email: 'ngochang@bizmanager.vn', password: 'staff123',   color: '#047857', bg: '#ECFDF5', border: '#A7F3D0', emoji: '👤' },
];

const FEATURES = [
  { Icon: BarChart3,   title: 'Dashboard thời gian thực',    desc: 'Tổng quan kinh doanh cập nhật liên tục' },
  { Icon: ShieldCheck, title: 'Phân quyền theo vai trò',     desc: 'Admin · Manager · Staff riêng biệt' },
  { Icon: PackageOpen, title: 'Quản lý toàn diện',           desc: 'Đơn hàng, kho, khách hàng, doanh thu' },
];

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]           = useState(false);
  const [errors, setErrors]             = useState<{ email?: string; password?: string }>({});
  const [activeDemo, setActiveDemo]     = useState<string | null>(null);
  const [focusField, setFocusField]     = useState<'email' | 'password' | null>(null);
  const [lang, setLang]                 = useState<'vi' | 'en'>('vi');

  const validate = (customEmail = email, customPassword = password) => {
    const e: typeof errors = {};
    if (!customEmail) e.email = 'Vui lòng nhập email';
    else if (!/\S+@\S+\.\S+/.test(customEmail)) e.email = 'Email không đúng định dạng';
    if (!customPassword) e.password = 'Vui lòng nhập mật khẩu';
    else if (customPassword.length < 6) e.password = 'Mật khẩu tối thiểu 6 ký tự';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLoginSubmit = async (targetEmail = email, targetPassword = password) => {
    if (!validate(targetEmail, targetPassword)) return;
    setLoading(true);
    try {
      const ok = await login(targetEmail, targetPassword);
      if (ok) {
        toast.success(lang === 'vi' ? 'Đăng nhập thành công! 👋' : 'Login successful! 👋');
        navigate('/dashboard');
      } else {
        toast.error(lang === 'vi' ? 'Email hoặc mật khẩu không chính xác' : 'Invalid email or password');
        setErrors({ email: ' ' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLoginSubmit();
  };

  const fillAndSubmitDemo = async (d: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(d.email);
    setPassword(d.password);
    setErrors({});
    setActiveDemo(d.role);
    // Auto submit to simulate frictionless experience
    await handleLoginSubmit(d.email, d.password);
  };

  const inputBorder = (field: 'email' | 'password') => {
    if (errors[field]) return '1.5px solid #EF4444';
    if (focusField === field) return '1.5px solid #2563EB';
    return '1.5px solid #D1D9E0';
  };
  const inputShadow = (field: 'email' | 'password') =>
    focusField === field ? '0 0 0 4px rgba(37,99,235,0.12)' : 'none';

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    }}>

      {/* ══════════════════════════════════════
          LEFT — Dark branding panel
      ══════════════════════════════════════ */}
      <div
        className="left-panel"
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(145deg, #0F172A 0%, #1E1B4B 55%, #1E3A8A 100%)',
          display: 'none',
        }}
      >
        {/* ─── decorative blobs ─── */}
        <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none' }}>
          <div style={{ position:'absolute', top:'-10%', right:'-5%',  width:580, height:580, borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,.38) 0%, transparent 65%)' }} />
          <div style={{ position:'absolute', bottom:'-12%', left:'-8%', width:620, height:620, borderRadius:'50%', background:'radial-gradient(circle, rgba(37,99,235,.3) 0%, transparent 65%)'  }} />
          <div style={{ position:'absolute', top:'42%', left:'38%',    width:350, height:350, borderRadius:'50%', background:'radial-gradient(circle, rgba(139,92,246,.15) 0%, transparent 65%)' }} />
          {/* grid */}
          <div style={{
            position:'absolute', inset:0,
            backgroundImage:`linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)`,
            backgroundSize:'52px 52px',
          }} />
        </div>

        {/* Logo - Positioned absolute to hug the far left edge */}
        <div style={{
          position: 'absolute', top: 32, left: 40, zIndex: 20,
          display: 'flex', alignItems: 'center', gap: 12
        }}>
          <div style={{
            width:40, height:40, flexShrink:0,
            background:'linear-gradient(135deg,#6366F1,#2563EB)',
            borderRadius:11,
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 4px 14px rgba(99,102,241,.45)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div>
            <p style={{ color:'white', fontWeight:800, fontSize:18, margin:0, letterSpacing:'-0.015em' }}>BizManager</p>
            <p style={{ color:'rgba(148,163,184,.75)', fontSize:12, margin:0 }}>Business Management Platform</p>
          </div>
        </div>

        {/* ─── content ─── */}
        <div style={{
          position:'relative', zIndex:10,
          height:'100%',
          display:'flex', flexDirection:'column',
          justifyContent:'center',
          padding:'80px 60px 40px',
          margin: '0 auto',
          width: '100%',
          maxWidth: 720,
          boxSizing: 'border-box',
        }}>

          {/* Hero text & Features - Centered & stretched */}
          <div style={{ margin: '24px 0 40px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {/* Status badge */}
            <div style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'rgba(99,102,241,.18)',
              border:'1px solid rgba(99,102,241,.35)',
              borderRadius:100, padding:'6px 16px',
              marginBottom:24,
            }}>
              <span style={{ width:8, height:8, background:'#4ADE80', borderRadius:'50%', display:'block', boxShadow:'0 0 8px #4ADE80' }} />
              <span style={{ color:'#A5B4FC', fontSize:12.5, fontWeight:600 }}>
                {lang === 'vi' ? 'Hệ thống đang hoạt động' : 'Systems Operational'}
              </span>
            </div>

            <h1 style={{
              color:'white',
              fontSize:48, fontWeight:900,
              lineHeight:1.18, margin:'0 0 20px',
              letterSpacing:'-0.03em',
              width: '100%',
              maxWidth: 640,
            }}>
              {lang === 'vi' ? 'Quản lý doanh nghiệp' : 'Manage your business'}<br />
              <span style={{
                background:'linear-gradient(110deg,#A5B4FC 0%,#60A5FA 55%,#6EE7B7 100%)',
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
              }}>
                {lang === 'vi' ? 'thông minh & hiệu quả' : 'smarter & faster'}
              </span>
            </h1>

            <p style={{
              color:'rgba(148,163,184,.9)',
              fontSize:16, lineHeight:1.75,
              margin:'0 0 36px', 
              width: '100%',
              maxWidth: 580,
            }}>
              {lang === 'vi' 
                ? 'Nền tảng quản lý toàn diện giúp bạn kiểm soát đơn hàng, sản phẩm, khách hàng và doanh thu ngay trên một giao diện trực quan duy nhất.'
                : 'An all-in-one workspace designed to keep track of orders, manage inventory, coordinate employees, and monitor revenue streams.'}
            </p>

            {/* Features list - 3-Column Grid to stretch horizontally */}
            <div style={{ display:'grid', gridTemplateColumns: '1fr 1fr 1fr', gap:16, width: '100%', maxWidth: 660 }}>
              {FEATURES.map(({ Icon, title, desc }) => (
                <div key={title} style={{
                  display:'flex', flexDirection: 'column', alignItems:'center', gap:14,
                  padding:'20px 16px',
                  background:'rgba(255,255,255,.05)',
                  border:'1px solid rgba(255,255,255,.08)',
                  borderRadius:14,
                  backdropFilter:'blur(8px)',
                  boxSizing: 'border-box',
                  textAlign: 'center',
                }}>
                  <div style={{
                    width:40, height:40, flexShrink:0,
                    background:'rgba(99,102,241,.25)',
                    borderRadius:10,
                    display:'flex', alignItems:'center', justifyContent:'center',
                  }}>
                    <Icon size={18} color="#A5B4FC" />
                  </div>
                  <div>
                    <p style={{ color:'rgba(226,232,240,.95)', fontSize:13.5, fontWeight:700, margin:'0 0 4px', lineHeight: 1.3 }}>{title}</p>
                    <p style={{ color:'rgba(148,163,184,.7)', fontSize:11.5, margin:0, lineHeight: 1.4 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats - Centered & Stretched */}
          <div style={{
            display:'flex',
            padding:'20px 0 0',
            borderTop:'1px solid rgba(255,255,255,.08)',
            width: '100%',
            maxWidth: 660,
            justifyContent: 'space-between',
            margin: '0 auto',
          }}>
            {[[
              '2.500+', lang === 'vi' ? 'Đơn hàng' : 'Orders'
            ], [
              '150+', lang === 'vi' ? 'Sản phẩm' : 'Products'
            ], [
              '500+', lang === 'vi' ? 'Khách hàng' : 'Customers'
            ]].map(([v, l], i) => (
              <div key={l} style={{
                flex: 1,
                textAlign: 'center',
                borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}>
                <p style={{ color:'white', fontSize:22, fontWeight:800, margin:0, letterSpacing:'-0.015em' }}>{v}</p>
                <p style={{ color:'rgba(148,163,184,.65)', fontSize:12, margin:'4px 0 0' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          RIGHT — Login form
      ══════════════════════════════════════ */}
      <div style={{
        width:'100%', maxWidth:540,
        flexShrink:0,
        display:'flex', flexDirection:'column',
        background:'#F8FAFC',
        borderLeft:'1px solid #E2E8F0',
        overflowY:'auto',
      }}>

        {/* Top bar */}
        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'0 44px',
          height:70,
          borderBottom:'1px solid #E9EDF2',
          background:'white',
          flexShrink:0,
        }}>
          {/* Mobile logo */}
          <div className="mobile-logo" style={{ display:'none', alignItems:'center', gap:10 }}>
            <div style={{
              width:32, height:32,
              background:'linear-gradient(135deg,#2563EB,#1D4ED8)',
              borderRadius:8,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span style={{ fontWeight:800, fontSize:15, color:'#0F172A' }}>BizManager</span>
          </div>

          {/* Desktop Left greeting */}
          <div className="desktop-topbar-left" style={{ display:'flex' }}>
            <span style={{ fontSize:13.5, color:'#64748B', fontWeight:500 }}>
              {lang === 'vi' ? 'Hệ thống Quản lý Doanh nghiệp' : 'Enterprise Admin Portal'}
            </span>
          </div>

          {/* Language Switcher & Help */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* Lang Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', position: 'relative' }}>
              <button 
                onClick={() => setLang(l => l === 'vi' ? 'en' : 'vi')}
                style={{
                  background: 'none', border: 'none', padding: 0, cursor: 'pointer',
                  fontSize: 13, fontWeight: 600, color: '#4B5563', display: 'flex', alignItems: 'center', gap: 4,
                  fontFamily: 'inherit'
                }}
              >
                <span>{lang === 'vi' ? '🇻🇳 Tiếng Việt' : '🇺🇸 English'}</span>
              </button>
            </div>

            <a href="#" style={{
              fontSize:13.5, color:'#2563EB', fontWeight:600,
              textDecoration:'none', letterSpacing:'-0.01em',
            }}>
              {lang === 'vi' ? 'Trợ giúp?' : 'Help?'}
            </a>
          </div>
        </div>

        {/* Form area */}
        <div style={{
          flex:1,
          display:'flex', alignItems:'center', justifyContent:'center',
          padding:'48px 44px',
        }}>
          <div style={{ width:'100%', maxWidth:420 }}>

            {/* Heading */}
            <div style={{ marginBottom:28 }}>
              <h2 style={{
                fontSize:26, fontWeight:800,
                color:'#0F172A', margin:'0 0 6px',
                letterSpacing:'-0.025em',
              }}>
                {lang === 'vi' ? 'Đăng nhập' : 'Sign in'}
              </h2>
              <p style={{ color:'#64748B', fontSize:14.5, margin:0, lineHeight:1.5 }}>
                {lang === 'vi' ? 'Nhập thông tin truy cập hệ thống của bạn' : 'Access your dashboard with credentials'}
              </p>
            </div>

            {/* Demo accounts */}
            <div style={{
              padding:'16px 18px',
              background:'white',
              border:'1px solid #E2E8F0',
              borderRadius:14,
              marginBottom:24,
              boxShadow:'0 1px 3px rgba(0,0,0,0.04)',
            }}>
              <p style={{
                fontSize:11.5, fontWeight:700, color:'#94A3B8',
                textTransform:'uppercase', letterSpacing:'0.07em',
                margin:'0 0 12px',
              }}>
                ⚡ {lang === 'vi' ? 'Một chạm vào ngay — Demo' : 'One-click Login — Demo'}
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
                {DEMO_ACCOUNTS.map(d => (
                  <button
                    key={d.role}
                    onClick={() => fillAndSubmitDemo(d)}
                    disabled={loading}
                    style={{
                      padding:'12px 8px',
                      borderRadius:10,
                      border:`1.5px solid ${activeDemo === d.role ? d.border : '#E9EDF2'}`,
                      background: activeDemo === d.role ? d.bg : '#FAFAFA',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      textAlign:'center',
                      fontFamily:'inherit',
                      transition:'all 0.15s',
                      outline:'none',
                    }}
                  >
                    <div style={{ fontSize:18, marginBottom:4 }}>{d.emoji}</div>
                    <div style={{ fontSize:12.5, fontWeight:700, color: activeDemo === d.role ? d.color : '#4B5563' }}>{d.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:22 }}>
              <div style={{ flex:1, height:1, background:'#E2E8F0' }} />
              <span style={{ fontSize:12.5, color:'#94A3B8', whiteSpace:'nowrap', fontWeight:500 }}>
                {lang === 'vi' ? 'hoặc đăng nhập thủ công' : 'or log in manually'}
              </span>
              <div style={{ flex:1, height:1, background:'#E2E8F0' }} />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate style={{ display:'flex', flexDirection:'column', gap:18 }}>

              {/* Email */}
              <div>
                <label style={{ display:'block', fontSize:14, fontWeight:600, color:'#374151', marginBottom:8 }}>
                  Email
                </label>
                <input
                  id="login-email"
                  type="text"
                  autoComplete="email"
                  value={email}
                  placeholder="email@bizmanager.vn"
                  onChange={e => { setEmail(e.target.value); setErrors(p=>({...p,email:undefined})); setActiveDemo(null); }}
                  onFocus={() => setFocusField('email')}
                  onBlur={() => setFocusField(null)}
                  style={{
                    width:'100%', height:48,
                    padding:'0 16px',
                    border: inputBorder('email'),
                    borderRadius:10,
                    fontSize:14.5, color:'#111827',
                    background:'white',
                    outline:'none',
                    boxSizing:'border-box',
                    fontFamily:'inherit',
                    boxShadow: inputShadow('email'),
                    transition:'border 0.15s, box-shadow 0.15s',
                  }}
                />
                {errors.email && (
                  <p style={{ margin:'6px 0 0', fontSize:12.5, color:'#EF4444' }}>{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:8 }}>
                  <label style={{ fontSize:14, fontWeight:600, color:'#374151' }}>
                    {lang === 'vi' ? 'Mật khẩu' : 'Password'}
                  </label>
                  <button type="button" style={{
                    background:'none', border:'none', cursor:'pointer',
                    fontSize:13, color:'#2563EB', fontWeight:600,
                    fontFamily:'inherit', padding:0,
                  }}>
                    {lang === 'vi' ? 'Quên mật khẩu?' : 'Forgot password?'}
                  </button>
                </div>
                <div style={{ position:'relative' }}>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    placeholder={lang === 'vi' ? 'Nhập mật khẩu' : 'Enter password'}
                    onChange={e => { setPassword(e.target.value); setErrors(p=>({...p,password:undefined})); setActiveDemo(null); }}
                    onFocus={() => setFocusField('password')}
                    onBlur={() => setFocusField(null)}
                    style={{
                      width:'100%', height:48,
                      padding:'0 44px 0 16px',
                      border: inputBorder('password'),
                      borderRadius:10,
                      fontSize:14.5, color:'#111827',
                      background:'white',
                      outline:'none',
                      boxSizing:'border-box',
                      fontFamily:'inherit',
                      boxShadow: inputShadow('password'),
                      transition:'border 0.15s, box-shadow 0.15s',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    style={{
                      position:'absolute', right:14, top:'50%', transform:'translateY(-50%)',
                      background:'none', border:'none', cursor:'pointer',
                      color:'#9CA3AF', padding:0, display:'flex',
                    }}
                  >
                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                  </button>
                </div>
                {errors.password && (
                  <p style={{ margin:'6px 0 0', fontSize:12.5, color:'#EF4444' }}>{errors.password}</p>
                )}
              </div>

              {/* Remember */}
              <label style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer', marginTop:-2 }}>
                <input type="checkbox" style={{ width:15, height:15, accentColor:'#2563EB', cursor:'pointer', flexShrink:0 }} />
                <span style={{ fontSize:13.5, color:'#4B5563', fontWeight:500 }}>
                  {lang === 'vi' ? 'Giữ tôi luôn đăng nhập' : 'Keep me signed in'}
                </span>
              </label>

              {/* Submit */}
              <button
                id="login-submit"
                type="submit"
                disabled={loading}
                style={{
                  width:'100%', height:48,
                  marginTop:6,
                  borderRadius:10, border:'none',
                  background: loading ? '#93C5FD' : '#2563EB',
                  color:'white',
                  fontSize:15, fontWeight:700,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                  fontFamily:'inherit',
                  transition:'background 0.15s',
                  boxShadow:'0 2px 4px rgba(37,99,235,.24)',
                  letterSpacing:'0.01em',
                }}
                onMouseEnter={e=>{ if(!loading)(e.currentTarget as HTMLButtonElement).style.background='#1D4ED8'; }}
                onMouseLeave={e=>{ if(!loading)(e.currentTarget as HTMLButtonElement).style.background='#2563EB'; }}
              >
                {loading
                  ? <><Loader2 size={18} style={{ animation:'spin 1s linear infinite' }} /> {lang === 'vi' ? 'Đang đăng nhập...' : 'Signing in...'}</>
                  : (lang === 'vi' ? 'Đăng nhập' : 'Sign in')}
              </button>

              {/* SSO divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '6px 0' }}>
                <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>{lang === 'vi' ? 'hoặc tiếp tục với' : 'or continue with'}</span>
                <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
              </div>

              {/* Social buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  {
                    label: 'Google',
                    icon: (
                      <svg width="17" height="17" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    ),
                  },
                  {
                    label: 'Microsoft',
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 23 23">
                        <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
                        <rect x="12" y="1" width="10" height="10" fill="#7FBA00"/>
                        <rect x="1" y="12" width="10" height="10" fill="#00A4EF"/>
                        <rect x="12" y="12" width="10" height="10" fill="#FFB900"/>
                      </svg>
                    ),
                  },
                ].map(btn => (
                  <button
                    key={btn.label}
                    type="button"
                    style={{
                      height: 42,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      border: '1.5px solid #E5E7EB',
                      borderRadius: 8,
                      background: 'white',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#374151',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#F9FAFB'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#D1D5DB'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'white'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#E5E7EB'; }}
                  >
                    {btn.icon}
                    {btn.label}
                  </button>
                ))}
              </div>
            </form>

            {/* Footer note */}
            <p style={{
              marginTop:32, textAlign:'center',
              fontSize:12.5, color:'#CBD5E1',
              borderTop:'1px solid #F1F5F9', paddingTop:24,
            }}>
              © 2026 BizManager · {lang === 'vi' ? 'Nền tảng quản lý doanh nghiệp' : 'Enterprise Management Platform'}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @media (min-width: 1024px) {
          .left-panel { display: flex !important; }
          .mobile-logo { display: none !important; }
          .desktop-topbar-left { display: flex !important; }
        }
        @media (max-width: 1023px) {
          .mobile-logo { display: flex !important; }
          .desktop-topbar-left { display: none !important; }
        }
      `}</style>
    </div>
  );
};
