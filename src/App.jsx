import React, { useState, useContext, useEffect } from 'react';
import bgDog from './assets/dog.png';
import { User, Mail, Lock, EyeOff, Eye, Phone, MapPin, ArrowLeft, PawPrint, Heart, X, Search, Home, List, AlertCircle, Gift, Menu, LogOut, Check, Shield, ArrowRight } from 'lucide-react';
import './index.css';

import { Dashboard, PetList, PetForm, AdoptionProcess, Rescue, Donations, Profile, UserAvatar } from './pages.jsx';
import { AppContext } from './context/AppContext.jsx';

const Toast = ({ show, message, type }) => (
  <div className={`toast-notification ${show ? 'show' : ''} ${type}`}>
    {type === 'success' ? <Check size={18} color="#10b981" /> : <AlertCircle size={18} color="#ef4444" />}
    <span>{message}</span>
  </div>
);

function App() {
  const [view, setView] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');

  const {
    toast, showToast,
    currentUser, login, register, logout, resetPassword,
    pets, discoverablePets, currentPetIndex, handleSwipe, showMatch, setShowMatch, matchedPet, executeAdoption
  } = useContext(AppContext);

  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', telefone: '', endereco: '' });
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Close mobile menu on route change
  useEffect(() => { setIsMobileMenuOpen(false); }, [view]);

  // Redirect logged-in user away from auth screens
  useEffect(() => {
    if (currentUser && (view === 'login' || view === 'register')) {
      setView('dashboard');
    }
  }, [currentUser, view]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const success = login(loginData.email, loginData.password);
    if (success) {
      showToast("Que bom ter você de volta!");
      setLoginData({ email: '', password: '' });
    } else {
      showToast("E-mail ou senha incorretos!", "error");
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return showToast("As senhas não coincidem!", "error");
    }
    if (formData.password.length < 6) {
      return showToast("A senha deve ter pelo menos 6 caracteres", "error");
    }
    const success = register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      telefone: formData.telefone,
      endereco: formData.endereco
    });
    if (success) {
      showToast("Conta criada com sucesso! Faça seu login.");
      setFormData({ name: '', email: '', password: '', confirmPassword: '', telefone: '', endereco: '' });
      setView('login');
    } else {
      showToast("Este e-mail já está em uso.", "error");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (forgotNewPassword !== forgotConfirmPassword) {
      return showToast("As senhas não coincidem!", "error");
    }
    if (forgotNewPassword.length < 6) {
      return showToast("A nova senha deve ter pelo menos 6 caracteres", "error");
    }
    const success = resetPassword(forgotEmail, forgotNewPassword);
    if (success) {
      showToast("Senha alterada com sucesso!");
      setShowForgotModal(false);
      setForgotEmail('');
      setForgotNewPassword('');
      setForgotConfirmPassword('');
    } else {
      showToast("E-mail não encontrado no sistema.", "error");
    }
  };

  const handleLogout = () => {
    logout();
    setView('login');
    setFormData({ name: '', email: '', password: '', confirmPassword: '', telefone: '', endereco: '' });
    setLoginData({ email: '', password: '' });
  };

  // ─── LOGIN SCREEN ───
  const renderLogin = () => (
    <div className="app-container fade-in">
      <Toast show={toast.show} message={toast.message} type={toast.type} />

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-overlay" onClick={() => setShowForgotModal(false)}>
          <div className="modal-content fade-in" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForgotModal(false)}><X size={24} /></button>
            <h2 className="card-title-premium" style={{ fontSize: '2rem' }}>Redefinir Senha</h2>
            <p className="card-subtitle-premium" style={{ marginBottom: '32px' }}>Insira seu e-mail e a nova senha desejada.</p>
            <form onSubmit={handleForgotPassword}>
              <div className="input-wrapper-premium">
                <label className="label-premium">E-mail cadastrado</label>
                <div className="input-group-premium">
                  <Mail className="input-icon-premium" size={20} />
                  <input type="email" placeholder="Seu e-mail" className="input-premium" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} required />
                </div>
              </div>
              <div className="input-wrapper-premium">
                <label className="label-premium">Nova senha</label>
                <div className="input-group-premium">
                  <Lock className="input-icon-premium" size={20} />
                  <input type="password" placeholder="Mínimo 6 caracteres" className="input-premium" value={forgotNewPassword} onChange={e => setForgotNewPassword(e.target.value)} required minLength={6} />
                </div>
              </div>
              <div className="input-wrapper-premium">
                <label className="label-premium">Confirmar nova senha</label>
                <div className="input-group-premium">
                  <Lock className="input-icon-premium" size={20} />
                  <input type="password" placeholder="Confirme a senha" className="input-premium" value={forgotConfirmPassword} onChange={e => setForgotConfirmPassword(e.target.value)} required minLength={6} />
                </div>
              </div>
              <button type="submit" className="btn-submit-premium" style={{ marginTop: '16px' }}>Salvar nova senha</button>
            </form>
          </div>
        </div>
      )}

      {/* Left panel — editorial brand */}
      <div className="left-panel" style={{ background: '#1f3024', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(209,107,71,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '80px', left: '-100px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(42,65,50,0.7)', pointerEvents: 'none' }} />

        <div className="brand-logo-top" style={{ zIndex: 10, position: 'relative' }}>
          <PawPrint size={28} fill="white" strokeWidth={0} />
          <span style={{ fontSize: '1.5rem' }}>PetMatch</span>
        </div>

        <div style={{ zIndex: 10, position: 'relative', marginTop: 'auto', paddingBottom: '200px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(209,107,71,0.15)', border: '1px solid rgba(209,107,71,0.28)', borderRadius: '100px', padding: '6px 14px', marginBottom: '28px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d16b47', display: 'block' }} />
            <span style={{ color: '#d16b47', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Adoção consciente</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3vw, 2.9rem)', lineHeight: 1.08, color: '#f3eae1', fontFamily: "'Poppins', sans-serif", fontWeight: 700, marginBottom: '20px' }}>
            Conexões que<br />mudam <em style={{ color: '#d16b47', fontStyle: 'normal' }}>vidas.</em> ♡
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'rgba(243,234,225,0.6)', lineHeight: 1.7, maxWidth: '340px', marginBottom: '40px' }}>
            Encontre o seu melhor amigo e transforme histórias através da adoção consciente.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '14px 18px', maxWidth: '360px' }}>
            <div style={{ display: 'flex', marginRight: '4px' }}>
              {['#d16b47','#e8956b','#c4563a'].map((c, i) => (
                <div key={i} style={{ width: '30px', height: '30px', borderRadius: '50%', background: c, border: '2px solid rgba(255,255,255,0.15)', marginLeft: i > 0 ? '-8px' : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>🐾</div>
              ))}
            </div>
            <div>
              <p style={{ color: 'white', fontSize: '0.82rem', fontWeight: 600, lineHeight: 1 }}>+12.000 adoções realizadas</p>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', marginTop: '3px' }}>Junte-se à nossa comunidade</p>
            </div>
          </div>
        </div>

        <div className="mascot-container">
          <img src={bgDog} alt="Mascote PetMatch" className="layer-dog-premium" />
        </div>

        <PawPrint size={280} color="rgba(255,255,255,0.025)" strokeWidth={0} fill="currentColor"
          style={{ position: 'absolute', top: '60px', right: '-40px', transform: 'rotate(15deg)', zIndex: 1, pointerEvents: 'none' }} />
      </div>

      {/* Right panel — clean cream */}
      <div className="right-panel" style={{ background: '#fdfcf9' }}>
        <div style={{ width: '100%', maxWidth: '400px' }} className="fade-in">

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginBottom: '48px' }}>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af', margin: 0 }}>
              Novo por aqui?{' '}
              <button type="button" onClick={() => { setLoginData({ email: '', password: '' }); setView('register'); }}
                style={{ background: 'none', border: 'none', color: '#1f3024', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                Criar conta
              </button>
            </p>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1f3024', fontFamily: "'Poppins', sans-serif", lineHeight: 1.1, marginBottom: '6px' }}>Bem-vindo de volta</h2>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>Entre com seus dados para continuar</p>
          </div>

          <form onSubmit={handleLoginSubmit}>
            <div className="input-wrapper-premium">
              <label className="label-premium">E-mail</label>
              <div className="input-group-premium">
                <Mail className="input-icon-premium" size={17} />
                <input type="email" placeholder="seu@email.com" className="input-premium"
                  value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} required />
              </div>
            </div>
            <div className="input-wrapper-premium">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <label className="label-premium" style={{ margin: 0 }}>Senha</label>
                <a href="#" onClick={e => { e.preventDefault(); setShowForgotModal(true); }}
                  style={{ fontSize: '0.78rem', color: '#d16b47', fontWeight: 600, textDecoration: 'none' }}>Esqueci a senha</a>
              </div>
              <div className="input-group-premium">
                <Lock className="input-icon-premium" size={17} />
                <input type={showPassword ? 'text' : 'password'} placeholder="Sua senha" className="input-premium"
                  value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} required />
                <button type="button" className="input-action-premium" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-submit-premium" style={{ marginTop: '20px', height: '48px', borderRadius: '12px', fontSize: '0.95rem' }}>
              <PawPrint size={18} fill="white" />
              Entrar na minha conta
              <ArrowRight size={18} style={{ marginLeft: 'auto' }} />
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
            <div style={{ flex: 1, height: '1px', background: '#ece9e3' }} />
            <span style={{ fontSize: '0.78rem', color: '#c4c9d4', fontWeight: 500 }}>ou</span>
            <div style={{ flex: 1, height: '1px', background: '#ece9e3' }} />
          </div>

          <button type="button" onClick={() => { setLoginData({ email: '', password: '' }); setView('register'); }}
            style={{ width: '100%', height: '48px', background: 'white', border: '1.5px solid #e5e7eb', borderRadius: '12px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.9rem', fontWeight: 600, color: '#1f3024', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <User size={17} /> Criar uma conta gratuita
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '28px', padding: '14px 18px', background: '#f4f5f1', borderRadius: '12px' }}>
            <Shield size={16} color="#1f3024" style={{ flexShrink: 0 }} />
            <p style={{ fontSize: '0.77rem', color: '#6b7280', lineHeight: 1.4, margin: 0 }}>
              <strong style={{ color: '#374151' }}>Privacidade garantida.</strong> Seus dados são protegidos e jamais compartilhados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // ─── REGISTER SCREEN ───
  const renderRegister = () => (
    <div className="app-container fade-in">
      <Toast show={toast.show} message={toast.message} type={toast.type} />

      {/* Left: editorial bold panel */}
      <div className="left-panel" style={{ background: '#1f3024', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '-60px', width: '380px', height: '380px', borderRadius: '50%', background: 'rgba(209,107,71,0.07)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '340px', height: '340px', borderRadius: '50%', background: 'rgba(42,65,50,0.9)', pointerEvents: 'none' }} />

        <div className="brand-logo-top" style={{ zIndex: 10, position: 'relative' }}>
          <PawPrint size={28} fill="white" strokeWidth={0} />
          <span style={{ fontSize: '1.5rem' }}>PetMatch</span>
        </div>

        <div style={{ zIndex: 10, position: 'relative', marginTop: 'auto', marginBottom: 'auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(209,107,71,0.15)', border: '1px solid rgba(209,107,71,0.28)', borderRadius: '100px', padding: '6px 14px', marginBottom: '28px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d16b47', display: 'block' }} />
            <span style={{ color: '#d16b47', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Nova conta</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', lineHeight: 1.1, color: '#f3eae1', fontFamily: "'Poppins', sans-serif", fontWeight: 700, marginBottom: '20px' }}>
            Cada animal<br />merece um<br /><em style={{ color: '#d16b47', fontStyle: 'normal' }}>lar com amor.</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'rgba(243,234,225,0.6)', lineHeight: 1.7, maxWidth: '340px', marginBottom: '52px' }}>
            Cadastre-se gratuitamente e faça parte de uma comunidade que transforma vidas através da adoção responsável.
          </p>
          <div style={{ display: 'flex', gap: '36px' }}>
            {[{ v: '12k+', l: 'Adoções' }, { v: '4.8 ★', l: 'Avaliação' }, { v: '100%', l: 'Gratuito' }].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'white', fontFamily: "'Poppins', sans-serif" }}>{s.v}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '3px', letterSpacing: '0.3px' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <PawPrint size={320} color="rgba(255,255,255,0.025)" strokeWidth={0} fill="currentColor"
          style={{ position: 'absolute', bottom: '-50px', right: '-70px', transform: 'rotate(-18deg)', zIndex: 1, pointerEvents: 'none' }} />
      </div>

      {/* Right: clean cream form */}
      <div className="right-panel" style={{ background: '#fdfcf9' }}>
        <div style={{ width: '100%', maxWidth: '440px' }} className="fade-in">

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px' }}>
            <button type="button" onClick={() => { setFormData({ name: '', email: '', password: '', confirmPassword: '', telefone: '', endereco: '' }); setView('login'); }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: '#9ca3af', fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500 }}>
              <ArrowLeft size={17} /> Voltar
            </button>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af', margin: 0 }}>
              Já tem conta?{' '}
              <button type="button" onClick={() => { setFormData({ name: '', email: '', password: '', confirmPassword: '', telefone: '', endereco: '' }); setView('login'); }}
                style={{ background: 'none', border: 'none', color: '#1f3024', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                Entrar
              </button>
            </p>
          </div>

          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1f3024', fontFamily: "'Poppins', sans-serif", lineHeight: 1.1, marginBottom: '6px' }}>Criar conta</h2>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>Preencha os campos abaixo para começar</p>
          </div>

          <form onSubmit={handleRegisterSubmit}>
            <div className="input-wrapper-premium">
              <label className="label-premium">Nome completo</label>
              <div className="input-group-premium">
                <User className="input-icon-premium" size={17} />
                <input type="text" placeholder="Como podemos te chamar?" className="input-premium" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
              </div>
            </div>
            <div className="input-wrapper-premium">
              <label className="label-premium">E-mail</label>
              <div className="input-group-premium">
                <Mail className="input-icon-premium" size={17} />
                <input type="email" placeholder="seu@email.com" className="input-premium" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="input-wrapper-premium">
                <label className="label-premium">Senha</label>
                <div className="input-group-premium">
                  <Lock className="input-icon-premium" size={17} />
                  <input type={showPassword ? 'text' : 'password'} placeholder="Mín. 6 chars" className="input-premium" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                  <button type="button" className="input-action-premium" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
              </div>
              <div className="input-wrapper-premium">
                <label className="label-premium">Confirmar</label>
                <div className="input-group-premium">
                  <Lock className="input-icon-premium" size={17} />
                  <input type={showConfirmPassword ? 'text' : 'password'} placeholder="Repita" className="input-premium" value={formData.confirmPassword} onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })} required />
                  <button type="button" className="input-action-premium" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="input-wrapper-premium">
                <label className="label-premium">Telefone</label>
                <div className="input-group-premium">
                  <Phone className="input-icon-premium" size={17} />
                  <input type="tel" placeholder="(00) 00000-0000" className="input-premium" value={formData.telefone} onChange={e => setFormData({ ...formData, telefone: e.target.value })} required />
                </div>
              </div>
              <div className="input-wrapper-premium">
                <label className="label-premium">Cidade / UF</label>
                <div className="input-group-premium">
                  <MapPin className="input-icon-premium" size={17} />
                  <input type="text" placeholder="São Paulo, SP" className="input-premium" value={formData.endereco} onChange={e => setFormData({ ...formData, endereco: e.target.value })} required />
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.77rem', color: '#b0b7c3', lineHeight: 1.6, marginTop: '4px', marginBottom: 0 }}>
              Ao criar sua conta, você concorda com os{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#1f3024', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}>Termos</a>
              {' '}e a{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#1f3024', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}>Privacidade</a>.
            </p>
            <button type="submit" className="btn-submit-premium" style={{ marginTop: '16px', height: '48px', borderRadius: '12px', fontSize: '0.95rem' }}>
              <PawPrint size={18} fill="white" />
              Criar minha conta
              <ArrowRight size={18} style={{ marginLeft: 'auto' }} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  // ─── MAIN APP (Logged in) ───
  const renderInnerApp = () => {
    const navItems = [
      { id: 'dashboard', icon: <Home size={20} />, label: 'Dashboard' },
      { id: 'discover', icon: <Heart size={20} />, label: 'Match' },
      { id: 'pets', icon: <List size={20} />, label: 'Meus Pets' },
      { id: 'adoption', icon: <Check size={20} />, label: 'Adoções' },
      { id: 'rescue', icon: <AlertCircle size={20} />, label: 'Resgates' },
      { id: 'donations', icon: <Gift size={20} />, label: 'Doações' },
      { id: 'profile', icon: <User size={20} />, label: 'Perfil' },
    ];

    const renderContent = () => {
      switch (view) {
        case 'dashboard': return <Dashboard setView={setView} />;
        case 'pets': return <PetList setView={setView} setEditingPet={setEditingPet} />;
        case 'pet_form': return <PetForm setView={setView} editingPet={editingPet} setEditingPet={setEditingPet} />;
        case 'adoption': return <AdoptionProcess />;
        case 'rescue': return <Rescue setView={setView} />;
        case 'donations': return <Donations setView={setView} />;
        case 'profile': return <Profile />;
        case 'discover': {
          const currentPet = discoverablePets[currentPetIndex];
          return (
          <div className="fade-in" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="card-title-premium" style={{ fontSize: '2rem', marginBottom: '8px' }}>Encontre seu Match</h2>
            <p className="card-subtitle-premium" style={{ marginBottom: '32px' }}>Deslize para encontrar seu novo melhor amigo</p>
            {currentPet ? (
              <div className="premium-card" style={{ padding: 0, overflow: 'hidden' }}>
                <img src={currentPet.img} alt="" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
                <div style={{ padding: '32px' }}>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{currentPet.name}, {currentPet.age}</h3>
                  <p style={{ color: '#6b7280', marginBottom: '8px' }}>{currentPet.type}</p>
                  <p style={{ color: '#6b7280', fontSize: '0.95rem', marginBottom: '32px' }}>{currentPet.desc}</p>
                  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <button className="btn-outline-premium" style={{ width: '80px', height: '80px', borderRadius: '50%', color: '#ef4444', padding: 0 }} onClick={() => handleSwipe('pass')}><X size={32} /></button>
                    <button className="btn-submit-premium" style={{ width: '80px', height: '80px', borderRadius: '50%', marginTop: 0, padding: 0 }} onClick={() => handleSwipe('like')}><Heart size={32} fill="white" /></button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="premium-card" style={{ padding: '60px 40px' }}>
                <PawPrint size={48} color="#9ca3af" style={{ margin: '0 auto 16px' }} />
                <p style={{ color: '#6b7280' }}>Fim da lista! Volte mais tarde para ver novos pets.</p>
              </div>
            )}
          </div>
        );
        }
        default: return <Dashboard setView={setView} />;
      }
    };

    return (
      <div className="app-root-premium">
        <Toast show={toast.show} message={toast.message} type={toast.type} />

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="mobile-overlay fade-in" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="mobile-drawer" onClick={e => e.stopPropagation()}>
              <div className="mobile-drawer-header">
                <div className="brand-logo-top" style={{ fontSize: '1.3rem' }}>
                  <PawPrint size={24} fill="white" strokeWidth={0} />
                  <span>PetMatch</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={28} /></button>
              </div>
              <nav style={{ flex: 1 }}>
                {navItems.map(item => (
                  <button key={item.id} className={`nav-item-premium ${view === item.id || (item.id === 'pets' && view === 'pet_form') ? 'active' : ''}`} onClick={() => setView(item.id)}>
                    {item.icon} {item.label}
                  </button>
                ))}
              </nav>
              <button className="nav-item-premium" onClick={handleLogout} style={{ color: '#ef4444', marginTop: 'auto' }}>
                <LogOut size={20} /> Sair
              </button>
            </div>
          </div>
        )}

        {/* Desktop Sidebar */}
        <aside className="sidebar-premium">
          <div className="brand-logo-top" style={{ marginBottom: '48px' }}>
            <PawPrint size={28} fill="white" strokeWidth={0} />
            <span style={{ fontSize: '1.5rem' }}>PetMatch</span>
          </div>
          <nav style={{ flex: 1 }}>
            {navItems.map(item => (
              <button key={item.id} className={`nav-item-premium ${view === item.id || (item.id === 'pets' && view === 'pet_form') ? 'active' : ''}`} onClick={() => setView(item.id)}>
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
          <button className="nav-item-premium" onClick={handleLogout} style={{ color: '#ef4444', marginTop: 'auto' }}>
            <LogOut size={20} /> Sair
          </button>
        </aside>

        {/* Main Content */}
        <main className="main-content-premium">
          {/* Mobile Top Bar */}
          <header className="mobile-topbar-premium">
            <div className="brand-logo-top" style={{ fontSize: '1.1rem', color: '#1f3024' }}>
              <PawPrint size={22} fill="#1f3024" strokeWidth={0} />
              <span>PetMatch</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(true)} style={{ background: 'none', border: 'none', color: '#1f3024', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <Menu size={26} />
            </button>
          </header>

          {/* Scrollable page area */}
          <div className="page-scroll-area">
            {renderContent()}
          </div>

          {/* Mobile Bottom Nav */}
          <nav className="mobile-bottom-nav-premium">
            <button className={`mobile-nav-btn ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}><Home size={22} /><span>Home</span></button>
            <button className={`mobile-nav-btn ${view === 'discover' ? 'active' : ''}`} onClick={() => setView('discover')}><Heart size={22} /><span>Match</span></button>
            <button className={`mobile-nav-btn ${view === 'pets' || view === 'pet_form' ? 'active' : ''}`} onClick={() => setView('pets')}><List size={22} /><span>Pets</span></button>
            <button className={`mobile-nav-btn ${view === 'profile' ? 'active' : ''}`} onClick={() => setView('profile')}><User size={22} /><span>Perfil</span></button>
          </nav>
        </main>

        {/* Match Overlay */}
        {showMatch && matchedPet && (
          <div className="match-overlay fade-in">
            <h1 className="match-title-premium">Deu Match! 🎉</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '48px', color: 'rgba(255,255,255,0.9)' }}>Você e {matchedPet.name} combinaram!</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '64px' }}>
              <UserAvatar user={currentUser} size={140} style={{ border: '6px solid white', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', borderRadius: '50%' }} />
              <Heart size={48} color="#d16b47" fill="#d16b47" />
              <img src={matchedPet.img} style={{ width: '140px', height: '140px', borderRadius: '50%', objectFit: 'cover', border: '6px solid white', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} alt={matchedPet.name} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
              <button className="btn-submit-premium" style={{ background: 'white', color: '#1f3024', marginTop: 0 }} onClick={() => { executeAdoption(matchedPet); setView('adoption'); }}>Adotar Agora</button>
              <button className="btn-outline-premium" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white', background: 'transparent' }} onClick={() => setShowMatch(false)}>Continuar navegando</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ─── ROUTER ───
  if (!currentUser) {
    return view === 'register' ? renderRegister() : renderLogin();
  }
  return renderInnerApp();
}

export default App;
