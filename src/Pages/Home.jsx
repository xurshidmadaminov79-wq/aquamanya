import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  HeartHandshake,
  Star,
  TrendingUp,
} from 'lucide-react';

const formatPrice = (num) =>
  new Intl.NumberFormat('uz-UZ').format(Number(num) || 0) + ' so‘m';

export default function Home({ products, onNavigate }) {
  const totalSales = products.reduce((sum, p) => sum + (Number(p.sales) || 0), 0);
  const totalStock = products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
  const featured = products.slice(0, 3);
  const heroFish = products[0];

  const stats = [
    { label: 'Baliq turlari', value: `${products.length}+` },
    { label: 'Sotilgan mahsulotlar', value: `${totalSales}+` },
    { label: 'Omborda mavjud', value: `${totalStock} dona` },
    { label: 'Mijozlar bahosi', value: '4.9 / 5' },
  ];

  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Sog‘lom va tekshirilgan nasl',
      text: 'Har bir baliq sotuvdan oldin karantin va veterinariya nazoratidan o‘tkaziladi.',
    },
    {
      icon: Truck,
      title: 'Xavfsiz yetkazib berish',
      text: 'Maxsus kislorodli qadoqlarda Toshkent va viloyatlarga ehtiyotkorlik bilan yetkazamiz.',
    },
    {
      icon: HeartHandshake,
      title: 'Parvarish bo‘yicha maslahat',
      text: 'Suv harorati, filtr va ozuqa tanlashda bepul mutaxassis ko‘magi.',
    },
  ];

  return (
    <div className="aq-home">
      <style>{`
        .aq-home {
          display: flex;
          flex-direction: column;
          gap: 64px;
        }

        .aq-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 40px;
          align-items: center;
          min-height: 460px;
        }

        .aq-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          color: var(--accent);
          background: var(--accent-glow);
          border: 1px solid var(--border);
          margin-bottom: 18px;
        }

        .aq-hero-title {
          font-size: clamp(34px, 5vw, 54px);
          font-weight: 900;
          line-height: 1.08;
          letter-spacing: -0.03em;
          margin-bottom: 18px;
          color: var(--text);
        }

        .aq-hero-gradient {
          background: linear-gradient(135deg, #38bdf8, #14b8a6, #0284c7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .aq-hero-desc {
          font-size: 16px;
          color: var(--text-muted);
          max-width: 540px;
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .aq-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .aq-btn-lg {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease, border-color 0.2s ease;
        }

        .aq-btn-lg.primary {
          border: none;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          box-shadow: 0 12px 28px var(--accent-glow);
        }

        .aq-btn-lg.secondary {
          border: 1px solid var(--border);
          color: var(--text);
          background: var(--surface);
        }

        .aq-btn-lg:hover {
          transform: translateY(-2px);
        }

        .aq-hero-card {
          position: relative;
          border-radius: 26px;
          overflow: hidden;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          padding: 14px;
        }

        .aq-hero-img-wrap {
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          background: var(--bg-soft);
        }

        .aq-hero-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .aq-hero-card-body {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 8px 6px;
          gap: 12px;
        }

        .aq-hero-card-title {
          font-size: 18px;
          font-weight: 800;
          color: var(--text);
        }

        .aq-hero-card-cat {
          font-size: 13px;
          color: var(--text-muted);
        }

        .aq-hero-card-price {
          font-size: 16px;
          font-weight: 800;
          color: var(--accent);
          white-space: nowrap;
        }

        .aq-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .aq-stat-card {
          padding: 22px;
          border-radius: 20px;
          background: var(--surface);
          border: 1px solid var(--border);
          backdrop-filter: blur(12px);
          text-align: center;
        }

        .aq-stat-val {
          font-size: 28px;
          font-weight: 900;
          color: var(--text);
          margin-bottom: 4px;
        }

        .aq-stat-label {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .aq-section-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          margin-bottom: 22px;
          flex-wrap: wrap;
        }

        .aq-section-title {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--text);
        }

        .aq-section-sub {
          font-size: 14px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .aq-fish-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .aq-fish-card {
          border-radius: 22px;
          overflow: hidden;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .aq-fish-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
        }

        .aq-fish-img {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: var(--bg-soft);
        }

        .aq-fish-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .aq-fish-card:hover .aq-fish-img img {
          transform: scale(1.06);
        }

        .aq-fish-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 5px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          background: rgba(4, 13, 26, 0.72);
          color: #fff;
          backdrop-filter: blur(8px);
        }

        .aq-fish-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }

        .aq-fish-name {
          font-size: 18px;
          font-weight: 800;
          color: var(--text);
        }

        .aq-fish-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .aq-fish-meta {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .aq-fish-price {
          font-size: 16px;
          font-weight: 800;
          color: var(--accent);
        }

        .aq-fish-stat {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
        }

        .aq-benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .aq-benefit-card {
          padding: 24px;
          border-radius: 22px;
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .aq-benefit-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          color: var(--accent);
          background: var(--accent-glow);
          margin-bottom: 14px;
        }

        .aq-benefit-card h3 {
          font-size: 17px;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 8px;
        }

        .aq-benefit-card p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        @media (max-width: 980px) {
          .aq-hero {
            grid-template-columns: 1fr;
          }
          .aq-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .aq-fish-grid,
          .aq-benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .aq-fish-grid,
          .aq-benefits-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="aq-hero">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="aq-hero-badge">
            <Sparkles size={14} /> Aquamanya — Premium Akvarium Dunyosi
          </span>
          <h1 className="aq-hero-title">
            Uyingizga <span className="aq-hero-gradient">suv osti</span> sokinligi va go‘zalligini olib keling
          </h1>
          <p className="aq-hero-desc">
            Nodir tropik baliqlar, chidamli hovuz karp turlari va professional maslahatlar bitta zamonaviy platformada.
          </p>
          <div className="aq-hero-actions">
            <button className="aq-btn-lg primary" onClick={() => onNavigate('catalog')}>
              Katalogni ko‘rish <ArrowRight size={18} />
            </button>
            <button className="aq-btn-lg secondary" onClick={() => onNavigate('about')}>
              Biz haqimizda
            </button>
          </div>
        </motion.div>

        {heroFish && (
          <motion.div
            className="aq-hero-card"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { duration: 0.5 },
              y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <div className="aq-hero-img-wrap">
              <img src={heroFish.image} alt={heroFish.name} />
            </div>
            <div className="aq-hero-card-body">
              <div>
                <div className="aq-hero-card-title">{heroFish.name}</div>
                <div className="aq-hero-card-cat">{heroFish.category}</div>
              </div>
              <div className="aq-hero-card-price">{formatPrice(heroFish.price)}</div>
            </div>
          </motion.div>
        )}
      </section>

      <section className="aq-stats-grid">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="aq-stat-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="aq-stat-val">{s.value}</div>
            <div className="aq-stat-label">{s.label}</div>
          </motion.div>
        ))}
      </section>

      <section>
        <div className="aq-section-head">
          <div>
            <h2 className="aq-section-title">Mashhur baliqlar</h2>
            <p className="aq-section-sub">Mijozlarimiz eng ko‘p tanlaydigan top turlar</p>
          </div>
          <button className="aq-btn-lg secondary" onClick={() => onNavigate('catalog')}>
            Barchasini ko‘rish <ArrowRight size={16} />
          </button>
        </div>

        <div className="aq-fish-grid">
          {featured.map((fish, i) => (
            <motion.article
              key={fish.id}
              className="aq-fish-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="aq-fish-img">
                <img src={fish.image} alt={fish.name} />
                <span className="aq-fish-tag">{fish.category}</span>
              </div>
              <div className="aq-fish-body">
                <h3 className="aq-fish-name">{fish.name}</h3>
                <p className="aq-fish-desc">{fish.description}</p>
                <div className="aq-fish-meta">
                  <span className="aq-fish-price">{formatPrice(fish.price)}</span>
                  <span className="aq-fish-stat">
                    <Star size={14} fill="var(--warning)" color="var(--warning)" />
                    {fish.rating} · <TrendingUp size={13} /> {fish.sales}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="aq-benefits-grid">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          return (
            <motion.div
              key={b.title}
              className="aq-benefit-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="aq-benefit-icon">
                <Icon size={22} />
              </div>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}