import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Star,
  Package,
  TrendingUp,
  X,
  PhoneCall,
} from 'lucide-react';

const formatPrice = (num) =>
  new Intl.NumberFormat('uz-UZ').format(Number(num) || 0) + ' so‘m';

export default function Catalog({ products, onNavigate }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Barchasi');
  const [sortBy, setSortBy] = useState('default');
  const [selected, setSelected] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category).filter(Boolean));
    return ['Barchasi', ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((item) => {
      const matchCat = category === 'Barchasi' || item.category === category;
      const matchText =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);
      return matchCat && matchText;
    });

    if (sortBy === 'price_asc') {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price_desc') {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === 'sales') {
      list = [...list].sort((a, b) => Number(b.sales) - Number(a.sales));
    }

    return list;
  }, [products, search, category, sortBy]);

  return (
    <div className="aq-catalog">
      <style>{`
        .aq-catalog {
          display: flex;
          flex-direction: column;
          gap: 26px;
        }

        .aq-cat-head h1 {
          font-size: clamp(28px, 4vw, 38px);
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--text);
        }

        .aq-cat-head p {
          margin-top: 6px;
          font-size: 15px;
          color: var(--text-muted);
        }

        .aq-toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-radius: 20px;
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .aq-search-box {
          flex: 1;
          min-width: 240px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 14px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
        }

        .aq-search-box input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text);
          padding: 11px 0;
          font-size: 14px;
        }

        .aq-sort-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 12px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
        }

        .aq-sort-box select {
          border: none;
          outline: none;
          background: transparent;
          color: var(--text);
          padding: 11px 4px;
          font-size: 14px;
          cursor: pointer;
        }

        .aq-sort-box option {
          background: var(--surface-solid);
          color: var(--text);
        }

        .aq-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .aq-chip {
          padding: 8px 15px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .aq-chip:hover {
          border-color: var(--accent);
          color: var(--text);
        }

        .aq-chip.active {
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 6px 16px var(--accent-glow);
        }

        .aq-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .aq-card {
          border-radius: 22px;
          overflow: hidden;
          background: var(--surface);
          border: 1px solid var(--border);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .aq-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent);
        }

        .aq-card-img {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: var(--bg-soft);
        }

        .aq-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .aq-card:hover .aq-card-img img {
          transform: scale(1.06);
        }

        .aq-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 5px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          color: #fff;
          background: rgba(4, 13, 26, 0.72);
          backdrop-filter: blur(8px);
        }

        .aq-card-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 9px;
          flex: 1;
        }

        .aq-card-title {
          font-size: 18px;
          font-weight: 800;
          color: var(--text);
        }

        .aq-card-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.55;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .aq-card-stats {
          display: flex;
          gap: 12px;
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 600;
          margin-top: 2px;
        }

        .aq-card-stats span {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .aq-card-foot {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .aq-price {
          font-size: 17px;
          font-weight: 800;
          color: var(--accent);
        }

        .aq-more {
          font-size: 12px;
          font-weight: 700;
          color: var(--text);
          background: var(--bg-soft);
          border: 1px solid var(--border);
          padding: 6px 11px;
          border-radius: 10px;
        }

        .aq-empty {
          padding: 56px 20px;
          text-align: center;
          border-radius: 22px;
          background: var(--surface);
          border: 1px dashed var(--border);
          color: var(--text-muted);
        }

        /* Detail modal */
        .aq-detail-overlay {
          position: fixed;
          inset: 0;
          z-index: 1600;
          background: rgba(2, 8, 23, 0.72);
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          padding: 16px;
        }

        .aq-detail-card {
          width: 100%;
          max-width: 720px;
          border-radius: 24px;
          overflow: hidden;
          background: var(--surface-solid);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          position: relative;
        }

        .aq-detail-close {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 2;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.22);
          background: rgba(4, 13, 26, 0.65);
          color: #fff;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .aq-detail-img {
          width: 100%;
          max-height: 330px;
          object-fit: cover;
          display: block;
        }

        .aq-detail-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .aq-detail-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          flex-wrap: wrap;
        }

        .aq-detail-body h2 {
          font-size: 24px;
          font-weight: 900;
          color: var(--text);
        }

        .aq-detail-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .aq-metric-pill {
          padding: 12px;
          border-radius: 14px;
          background: var(--bg-soft);
          border: 1px solid var(--border);
          font-size: 13px;
          color: var(--text-muted);
        }

        .aq-metric-pill strong {
          display: block;
          font-size: 16px;
          color: var(--text);
          margin-top: 2px;
        }

        .aq-order-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: none;
          border-radius: 14px;
          padding: 13px 20px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          cursor: pointer;
        }

        @media (max-width: 960px) {
          .aq-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .aq-grid {
            grid-template-columns: 1fr;
          }
          .aq-detail-metrics {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="aq-cat-head">
        <h1>Baliqlar katalogi</h1>
        <p>Jami {filteredProducts.length} ta mahsulot topildi</p>
      </div>

      <div className="aq-toolbar">
        <div className="aq-search-box">
          <Search size={17} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Baliq nomi yoki tavsifi bo‘yicha qidiring..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="aq-sort-box">
          <SlidersHorizontal size={16} color="var(--text-muted)" />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Standart tartib</option>
            <option value="sales">Eng ko‘p sotilgan</option>
            <option value="price_asc">Avval arzonlari</option>
            <option value="price_desc">Avval qimmatlari</option>
          </select>
        </div>
      </div>

      <div className="aq-chips">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`aq-chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="aq-empty">
          Hech qanday baliq topilmadi. Qidiruv so‘zini yoki kategoriyani o‘zgartirib ko‘ring.
        </div>
      ) : (
        <div className="aq-grid">
          <AnimatePresence>
            {filteredProducts.map((item) => (
              <motion.article
                layout
                key={item.id}
                className="aq-card"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.24 }}
                onClick={() => setSelected(item)}
              >
                <div className="aq-card-img">
                  <img src={item.image} alt={item.name} />
                  <span className="aq-badge">{item.category}</span>
                </div>
                <div className="aq-card-body">
                  <h3 className="aq-card-title">{item.name}</h3>
                  <p className="aq-card-desc">{item.description}</p>
                  <div className="aq-card-stats">
                    <span>
                      <Package size={13} /> {item.stock} dona
                    </span>
                    <span>
                      <TrendingUp size={13} /> {item.sales} sotilgan
                    </span>
                    <span>
                      <Star size={13} fill="var(--warning)" color="var(--warning)" />
                      {item.rating}
                    </span>
                  </div>
                  <div className="aq-card-foot">
                    <span className="aq-price">{formatPrice(item.price)}</span>
                    <span className="aq-more">Batafsil</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div
            className="aq-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="aq-detail-card"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="aq-detail-close"
                onClick={() => setSelected(null)}
                aria-label="Yopish"
              >
                <X size={18} />
              </button>
              <img className="aq-detail-img" src={selected.image} alt={selected.name} />
              <div className="aq-detail-body">
                <div className="aq-detail-top">
                  <div>
                    <h2>{selected.name}</h2>
                    <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                      {selected.category}
                    </span>
                  </div>
                  <div className="aq-price" style={{ fontSize: 22 }}>
                    {formatPrice(selected.price)}
                  </div>
                </div>

                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 14 }}>
                  {selected.description}
                </p>

                <div className="aq-detail-metrics">
                  <div className="aq-metric-pill">
                    Omborda mavjud
                    <strong>{selected.stock} dona</strong>
                  </div>
                  <div className="aq-metric-pill">
                    Jami sotilgan
                    <strong>{selected.sales} dona</strong>
                  </div>
                  <div className="aq-metric-pill">
                    Reyting
                    <strong>{selected.rating} / 5</strong>
                  </div>
                </div>

                <button
                  className="aq-order-btn"
                  onClick={() => {
                    setSelected(null);
                    onNavigate('contact');
                  }}
                >
                  <PhoneCall size={17} /> Buyurtma berish uchun bog‘lanish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}