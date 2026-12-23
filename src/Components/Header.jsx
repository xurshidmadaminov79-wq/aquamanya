import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Fish,
  Sun,
  Moon,
  LogIn,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  Eye,
  EyeOff,
  Lock,
  User,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'catalog', label: 'Katalog' },
  { id: 'about', label: 'Biz haqimizda' },
  { id: 'contact', label: 'Aloqa' },
];

export default function Header({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  isAdmin,
  isLoginOpen,
  setIsLoginOpen,
  onLogin,
  onLogout,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isLoginOpen) {
        setIsLoginOpen(false);
        setError('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLoginOpen, setIsLoginOpen]);

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onLogin(login, password);
    if (ok) {
      setLogin('');
      setPassword('');
      setError('');
      setMobileOpen(false);
    } else {
      setError('Login yoki parol noto‘g‘ri!');
      setShakeKey((k) => k + 1);
    }
  };

  const openModal = () => {
    setError('');
    setIsLoginOpen(true);
    setMobileOpen(false);
  };

  return (
    <>
      <style>{`
        .aq-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 14px 20px;
          transition: all 0.3s ease;
        }

        .aq-header-inner {
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 10px 16px;
          border-radius: 18px;
          background: var(--surface);
          border: 1px solid var(--border);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: ${scrolled ? 'var(--shadow)' : '0 8px 24px rgba(0,0,0,0.08)'};
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }

        .aq-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .aq-brand-icon {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7, #14b8a6);
          box-shadow: 0 6px 18px var(--accent-glow);
        }

        .aq-nav {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .aq-nav-btn {
          position: relative;
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 600;
          padding: 9px 14px;
          border-radius: 12px;
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .aq-nav-btn:hover,
        .aq-nav-btn.active {
          color: var(--text);
        }

        .aq-nav-pill {
          position: absolute;
          inset: 0;
          z-index: -1;
          border-radius: 12px;
          background: var(--accent-glow);
          border: 1px solid var(--border);
        }

        .aq-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .aq-icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
          color: var(--text);
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .aq-icon-btn:hover {
          transform: translateY(-1px);
          border-color: var(--accent);
        }

        .aq-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border: none;
          border-radius: 12px;
          padding: 9px 15px;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          cursor: pointer;
          box-shadow: 0 6px 18px var(--accent-glow);
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .aq-primary-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.08);
        }

        .aq-outline-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 9px 13px;
          font-size: 14px;
          font-weight: 600;
          color: var(--text);
          background: var(--bg-soft);
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .aq-outline-btn:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .aq-mobile-toggle {
          display: none;
        }

        .aq-mobile-menu {
          max-width: 1240px;
          margin: 10px auto 0;
          padding: 14px;
          border-radius: 18px;
          background: var(--surface-solid);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .aq-mobile-link {
          width: 100%;
          text-align: left;
          padding: 11px 14px;
          border-radius: 12px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .aq-mobile-link.active {
          background: var(--accent-glow);
          color: var(--text);
        }

        /* Login Modal */
        .aq-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1500;
          background: rgba(2, 8, 23, 0.7);
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          padding: 16px;
        }

        .aq-modal-card {
          width: 100%;
          max-width: 400px;
          padding: 28px;
          border-radius: 24px;
          background: var(--surface-solid);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          position: relative;
        }

        .aq-modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
          color: var(--text-muted);
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .aq-modal-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          margin-bottom: 22px;
        }

        .aq-modal-title {
          font-size: 22px;
          font-weight: 800;
          color: var(--text);
        }

        .aq-modal-sub {
          font-size: 13px;
          color: var(--text-muted);
        }

        .aq-field {
          margin-bottom: 14px;
        }

        .aq-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 6px;
          color: var(--text-muted);
        }

        .aq-input-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 12px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .aq-input-wrap:focus-within {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-glow);
        }

        .aq-input-wrap input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text);
          padding: 12px 0;
          font-size: 14px;
        }

        .aq-eye-btn {
          border: none;
          background: none;
          color: var(--text-muted);
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        .aq-error {
          font-size: 13px;
          color: var(--danger);
          background: rgba(248, 113, 113, 0.12);
          border: 1px solid rgba(248, 113, 113, 0.28);
          padding: 9px 12px;
          border-radius: 10px;
          margin-bottom: 14px;
          text-align: center;
          font-weight: 600;
        }

        .aq-modal-submit {
          width: 100%;
          justify-content: center;
          padding: 12px;
          font-size: 15px;
          margin-top: 4px;
        }

        .aq-desktop-only {
          display: inline-flex;
        }

        @media (max-width: 860px) {
          .aq-nav,
          .aq-desktop-only {
            display: none;
          }
          .aq-mobile-toggle {
            display: grid;
          }
        }
      `}</style>

      <header className="aq-header">
        <div className="aq-header-inner">
          <button className="aq-brand" onClick={() => handleNavClick('home')}>
            <span className="aq-brand-icon">
              <Fish size={22} />
            </span>
            <span>Aquamanya</span>
          </button>

          <nav className="aq-nav" aria-label="Asosiy navigatsiya">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`aq-nav-btn ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {currentPage === item.id && (
                  <motion.span
                    layoutId="aq-nav-pill"
                    className="aq-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            ))}
            {isAdmin && (
              <button
                className={`aq-nav-btn ${currentPage === 'admin' ? 'active' : ''}`}
                onClick={() => handleNavClick('admin')}
              >
                {currentPage === 'admin' && (
                  <motion.span
                    layoutId="aq-nav-pill"
                    className="aq-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                Admin
              </button>
            )}
          </nav>

          <div className="aq-actions">
            <button
              className="aq-icon-btn"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}
              aria-label="Tema almashtirish"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'grid', placeItems: 'center' }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            {isAdmin ? (
              <>
                <button
                  className="aq-primary-btn aq-desktop-only"
                  onClick={() => handleNavClick('admin')}
                >
                  <ShieldCheck size={16} />
                  Panel
                </button>
                <button className="aq-outline-btn aq-desktop-only" onClick={onLogout}>
                  <LogOut size={16} />
                  Chiqish
                </button>
              </>
            ) : (
              <button className="aq-primary-btn aq-desktop-only" onClick={openModal}>
                <LogIn size={16} />
                Kirish
              </button>
            )}

            <button
              className="aq-icon-btn aq-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menyu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="aq-mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  className={`aq-mobile-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              ))}
              {isAdmin ? (
                <>
                  <button
                    className={`aq-mobile-link ${currentPage === 'admin' ? 'active' : ''}`}
                    onClick={() => handleNavClick('admin')}
                  >
                    Admin Panel
                  </button>
                  <button className="aq-outline-btn" onClick={onLogout}>
                    <LogOut size={16} />
                    Chiqish
                  </button>
                </>
              ) : (
                <button className="aq-primary-btn" onClick={openModal}>
                  <LogIn size={16} />
                  Admin Kirish
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {isLoginOpen && (
          <motion.div
            className="aq-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLoginOpen(false)}
          >
            <motion.div
              key={shakeKey}
              className="aq-modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: error ? [0, -8, 8, -5, 5, 0] : 0,
              }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="aq-modal-close"
                onClick={() => setIsLoginOpen(false)}
                aria-label="Yopish"
              >
                <X size={18} />
              </button>

              <div className="aq-modal-head">
                <div className="aq-brand-icon" style={{ width: 52, height: 52, borderRadius: 16 }}>
                  <ShieldCheck size={28} />
                </div>
                <h2 className="aq-modal-title">Aquamanya Admin</h2>
                <p className="aq-modal-sub">
                  Boshqaruv paneliga kirish uchun login va parolni kiriting
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="aq-field">
                  <label htmlFor="aq-login">Login</label>
                  <div className="aq-input-wrap">
                    <User size={16} color="var(--text-muted)" />
                    <input
                      id="aq-login"
                      type="text"
                      placeholder="Loginni kiriting"
                      value={login}
                      onChange={(e) => setLogin(e.target.value)}
                      autoFocus
                      required
                    />
                  </div>
                </div>

                <div className="aq-field">
                  <label htmlFor="aq-password">Parol</label>
                  <div className="aq-input-wrap">
                    <Lock size={16} color="var(--text-muted)" />
                    <input
                      id="aq-password"
                      type={showPass ? 'text' : 'password'}
                      placeholder="Parolni kiriting"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="aq-eye-btn"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label="Parolni ko‘rsatish"
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && <div className="aq-error">{error}</div>}

                <button type="submit" className="aq-primary-btn aq-modal-submit">
                  <LogIn size={17} />
                  Tizimga kirish
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}