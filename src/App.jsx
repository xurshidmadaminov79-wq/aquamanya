import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Catalog from './Pages/Catalog';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Admin from './Pages/Admin';

const createFishPlaceholder = (label, c1, c2) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="520" fill="url(#g)"/>
    <circle cx="650" cy="120" r="90" fill="rgba(255,255,255,0.08)"/>
    <circle cx="140" cy="400" r="120" fill="rgba(255,255,255,0.06)"/>
    <g transform="translate(400,245)" fill="rgba(255,255,255,0.9)">
      <path d="M-95,0 C-55,-65 35,-65 85,0 C35,65 -55,65 -95,0 Z"/>
      <polygon points="80,0 135,-42 135,42"/>
      <circle cx="-48" cy="-12" r="9" fill="${c1}"/>
    </g>
    <text x="400" y="395" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="rgba(255,255,255,0.92)">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const INITIAL_PRODUCTS = [
  {
    id: 'aq-1',
    name: 'Koi Karp Gold',
    category: 'Hovuz baliqlari',
    price: 450000,
    stock: 18,
    sales: 142,
    rating: 4.9,
    image: createFishPlaceholder('Koi Karp Gold', '#0ea5e9', '#1e3a8a'),
    description:
      'Yaponiya naslidagi chidamli va yorqin rangli hovuz balig‘i. Ochiq dekorativ hovuzlar uchun juda mos.',
  },
  {
    id: 'aq-2',
    name: 'Discus Royal Blue',
    category: 'Tropik',
    price: 380000,
    stock: 11,
    sales: 96,
    rating: 4.8,
    image: createFishPlaceholder('Discus Royal Blue', '#0284c7', '#0f172a'),
    description:
      'Akvariumning haqiqiy qiroli. Sokkin xarakterga ega, iliq (28–30°C) va toza suvni yaxshi ko‘radi.',
  },
  {
    id: 'aq-3',
    name: 'Betta Halfmoon',
    category: 'Mini akvarium',
    price: 120000,
    stock: 34,
    sales: 268,
    rating: 4.9,
    image: createFishPlaceholder('Betta Halfmoon', '#06b6d4', '#1d4ed8'),
    description:
      'Keng yarimoy dumli nafis baliq. Kichik stol usti akvariumlari uchun parvarishi oson variant.',
  },
  {
    id: 'aq-4',
    name: 'Neon Tetra Guruh (10 dona)',
    category: 'Tropik',
    price: 95000,
    stock: 46,
    sales: 412,
    rating: 4.7,
    image: createFishPlaceholder('Neon Tetra', '#14b8a6', '#0c4a6e'),
    description:
      'Yorug‘likda moviy-qizil jilvalanadigan tinch baliqlar. O‘simlikli akvariumlarda guruh bo‘lib chiroyli suzadi.',
  },
];

const VALID_PAGES = ['home', 'catalog', 'about', 'contact', 'admin'];

const readPageFromHash = () => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'home';
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('aquamanya_theme') || 'dark';
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('aquamanya_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('aquamanya_auth') === 'true';
  });

  const [currentPage, setCurrentPage] = useState(readPageFromHash);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aquamanya_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('aquamanya_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aquamanya_auth', String(isAdmin));
  }, [isAdmin]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readPageFromHash();
      if (next === 'admin' && !isAdmin) {
        setIsLoginOpen(true);
        setCurrentPage('home');
        return;
      }
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [isAdmin]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  }, []);

  const navigate = useCallback(
    (page) => {
      if (page === 'admin' && !isAdmin) {
        setIsLoginOpen(true);
        return;
      }
      setCurrentPage(page);
      window.location.hash = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [isAdmin]
  );

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogin = (login, password) => {
    if (login.trim() === 'salom' && password === '0000') {
      setIsAdmin(true);
      setIsLoginOpen(false);
      setCurrentPage('admin');
      window.location.hash = 'admin';
      showToast('Admin panelga muvaffaqiyatli kirdingiz!');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentPage('home');
    window.location.hash = 'home';
    showToast('Tizimdan chiqildi', 'info');
  };

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `aq-${Date.now()}`,
      price: Number(productData.price) || 0,
      stock: Number(productData.stock) || 0,
      sales: Number(productData.sales) || 0,
      rating: Number(productData.rating) || 4.8,
      image:
        productData.image?.trim() ||
        createFishPlaceholder(productData.name || 'Aquamanya', '#0ea5e9', '#0f172a'),
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast('Yangi mahsulot qo‘shildi!');
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updatedData,
              price: Number(updatedData.price) || 0,
              stock: Number(updatedData.stock) || 0,
              sales: Number(updatedData.sales) || 0,
              rating: Number(updatedData.rating) || item.rating,
              image:
                updatedData.image?.trim() ||
                createFishPlaceholder(updatedData.name || item.name, '#0284c7', '#1e293b'),
            }
          : item
      )
    );
    showToast('Mahsulot yangilandi!');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    showToast('Mahsulot o‘chirildi', 'info');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'catalog':
        return <Catalog products={products} onNavigate={navigate} />;
      case 'about':
        return <About products={products} onNavigate={navigate} />;
      case 'contact':
        return <Contact showToast={showToast} />;
      case 'admin':
        return isAdmin ? (
          <Admin
            products={products}
            onAdd={addProduct}
            onUpdate={updateProduct}
            onDelete={deleteProduct}
            onLogout={handleLogout}
          />
        ) : (
          <Home products={products} onNavigate={navigate} />
        );
      default:
        return <Home products={products} onNavigate={navigate} />;
    }
  };

  return (
    <div className="aq-app">
      <style>{`
        :root, [data-theme="dark"] {
          --bg: #040d1a;
          --bg-soft: #09172b;
          --surface: rgba(13, 30, 54, 0.78);
          --surface-solid: #0d1e36;
          --border: rgba(56, 189, 248, 0.16);
          --text: #f0f9ff;
          --text-muted: #94b3d4;
          --accent: #38bdf8;
          --accent-strong: #0284c7;
          --accent-glow: rgba(56, 189, 248, 0.28);
          --danger: #f87171;
          --success: #34d399;
          --warning: #fbbf24;
          --shadow: 0 20px 50px rgba(2, 8, 23, 0.55);
        }

        [data-theme="light"] {
          --bg: #f4f9ff;
          --bg-soft: #e6f2ff;
          --surface: rgba(255, 255, 255, 0.88);
          --surface-solid: #ffffff;
          --border: rgba(14, 116, 144, 0.14);
          --text: #0b1f36;
          --text-muted: #4c6a8a;
          --accent: #0284c7;
          --accent-strong: #0369a1;
          --accent-glow: rgba(2, 132, 199, 0.2);
          --danger: #dc2626;
          --success: #059669;
          --warning: #d97706;
          --shadow: 0 18px 40px rgba(15, 45, 82, 0.1);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: var(--bg);
          color: var(--text);
          transition: background 0.35s ease, color 0.35s ease;
          overflow-x: hidden;
          line-height: 1.5;
        }

        .aq-app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(circle at 12% 10%, var(--accent-glow), transparent 36%),
            radial-gradient(circle at 88% 82%, rgba(20, 184, 166, 0.14), transparent 38%),
            var(--bg);
        }

        .aq-main {
          flex: 1;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 104px 20px 64px;
        }

        .aq-toast {
          position: fixed;
          right: 22px;
          bottom: 22px;
          z-index: 2000;
          padding: 13px 18px;
          border-radius: 14px;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          box-shadow: var(--shadow);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .aq-toast.success { background: linear-gradient(135deg, #059669, #0d9488); }
        .aq-toast.info { background: linear-gradient(135deg, #0284c7, #2563eb); }
        .aq-toast.error { background: linear-gradient(135deg, #dc2626, #e11d48); }

        @media (max-width: 640px) {
          .aq-main {
            padding: 92px 16px 48px;
          }
        }
      `}</style>

      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        isAdmin={isAdmin}
        isLoginOpen={isLoginOpen}
        setIsLoginOpen={setIsLoginOpen}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <main className="aq-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />

      <AnimatePresence>
        {toast && (
          <motion.div
            className={`aq-toast ${toast.type}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}