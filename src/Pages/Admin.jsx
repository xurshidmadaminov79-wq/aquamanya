import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Package,
  TrendingUp,
  DollarSign,
  BarChart3,
  X,
  Upload,
  LogOut,
  Star,
} from 'lucide-react';

const formatPrice = (num) =>
  new Intl.NumberFormat('uz-UZ').format(Number(num) || 0) + ' so‘m';

const EMPTY_FORM = {
  name: '',
  category: 'Tropik',
  price: '',
  stock: '',
  sales: '',
  rating: '4.8',
  image: '',
  description: '',
};

export default function Admin({ products, onAdd, onUpdate, onDelete, onLogout }) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const stats = useMemo(() => {
    const totalStock = products.reduce((s, p) => s + (Number(p.stock) || 0), 0);
    const totalSales = products.reduce((s, p) => s + (Number(p.sales) || 0), 0);
    const totalRevenue = products.reduce(
      (s, p) => s + (Number(p.price) || 0) * (Number(p.sales) || 0),
      0
    );
    return { count: products.length, totalStock, totalSales, totalRevenue };
  }, [products]);

  const topChart = useMemo(() => {
    const sorted = [...products]
      .sort((a, b) => Number(b.sales) - Number(a.sales))
      .slice(0, 5);
    const max = Math.max(1, ...sorted.map((p) => Number(p.sales) || 0));
    return sorted.map((p) => ({
      ...p,
      pct: Math.round(((Number(p.sales) || 0) / max) * 100),
    }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }, [products, search]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name || '',
      category: item.category || 'Tropik',
      price: String(item.price ?? ''),
      stock: String(item.stock ?? ''),
      sales: String(item.sales ?? ''),
      rating: String(item.rating ?? '4.8'),
      image: item.image || '',
      description: item.description || '',
    });
    setModalOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingId) {
      onUpdate(editingId, form);
    } else {
      onAdd(form);
    }
    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    onDelete(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="aq-admin">
      <style>{`
        .aq-admin {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .aq-admin-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .aq-admin-top h1 {
          font-size: clamp(26px, 4vw, 34px);
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--text);
        }

        .aq-admin-top p {
          font-size: 14px;
          color: var(--text-muted);
          margin-top: 3px;
        }

        .aq-admin-btns {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .aq-adm-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border-radius: 13px;
          padding: 10px 16px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .aq-adm-btn.primary {
          border: none;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          box-shadow: 0 8px 20px var(--accent-glow);
        }

        .aq-adm-btn.ghost {
          border: 1px solid var(--border);
          color: var(--text);
          background: var(--surface);
        }

        .aq-adm-btn.danger {
          border: none;
          color: #fff;
          background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        .aq-adm-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }

        /* KPI Cards */
        .aq-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .aq-kpi {
          padding: 20px;
          border-radius: 20px;
          background: var(--surface);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .aq-kpi-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          color: var(--accent);
          background: var(--accent-glow);
          flex-shrink: 0;
        }

        .aq-kpi span {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .aq-kpi strong {
          font-size: 20px;
          font-weight: 900;
          color: var(--text);
        }

        /* Chart */
        .aq-panel-card {
          padding: 22px;
          border-radius: 22px;
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .aq-panel-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 18px;
        }

        .aq-panel-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 17px;
          font-weight: 800;
          color: var(--text);
        }

        .aq-bars {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .aq-bar-row {
          display: grid;
          grid-template-columns: 180px 1fr 78px;
          align-items: center;
          gap: 12px;
          font-size: 13px;
        }

        .aq-bar-name {
          font-weight: 600;
          color: var(--text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .aq-bar-track {
          height: 11px;
          border-radius: 999px;
          background: var(--bg-soft);
          overflow: hidden;
        }

        .aq-bar-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #0ea5e9, #14b8a6);
        }

        .aq-bar-val {
          text-align: right;
          font-weight: 700;
          color: var(--text-muted);
        }

        /* Search + Table */
        .aq-adm-search {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 13px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
          min-width: 240px;
        }

        .aq-adm-search input {
          border: none;
          outline: none;
          background: transparent;
          color: var(--text);
          padding: 10px 0;
          font-size: 14px;
          width: 100%;
        }

        .aq-table-wrap {
          overflow-x: auto;
        }

        .aq-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 720px;
        }

        .aq-table th {
          text-align: left;
          font-size: 12px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          padding: 12px 10px;
          border-bottom: 1px solid var(--border);
        }

        .aq-table td {
          padding: 13px 10px;
          border-bottom: 1px solid var(--border);
          vertical-align: middle;
          font-size: 14px;
          color: var(--text);
        }

        .aq-table tr:last-child td {
          border-bottom: none;
        }

        .aq-prod-cell {
          display: flex;
          align-items: center;
          gap: 12px;
          max-width: 280px;
        }

        .aq-thumb {
          width: 56px;
          height: 42px;
          border-radius: 10px;
          object-fit: cover;
          border: 1px solid var(--border);
          flex-shrink: 0;
        }

        .aq-prod-name {
          font-weight: 700;
          color: var(--text);
        }

        .aq-prod-cat {
          font-size: 12px;
          color: var(--text-muted);
        }

        .aq-stock-pill {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }

        .aq-stock-pill.ok {
          background: rgba(52, 211, 153, 0.16);
          color: var(--success);
        }

        .aq-stock-pill.low {
          background: rgba(251, 191, 36, 0.16);
          color: var(--warning);
        }

        .aq-row-actions {
          display: flex;
          gap: 6px;
        }

        .aq-act-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
          color: var(--text);
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .aq-act-btn.edit:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .aq-act-btn.del:hover {
          border-color: var(--danger);
          color: var(--danger);
        }

        /* Form Modal */
        .aq-adm-overlay {
          position: fixed;
          inset: 0;
          z-index: 1700;
          background: rgba(2, 8, 23, 0.72);
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          padding: 16px;
          overflow-y: auto;
        }

        .aq-adm-modal {
          width: 100%;
          max-width: 600px;
          border-radius: 24px;
          padding: 26px;
          background: var(--surface-solid);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          max-height: 92vh;
          overflow-y: auto;
        }

        .aq-adm-modal-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .aq-adm-modal-head h2 {
          font-size: 21px;
          font-weight: 800;
          color: var(--text);
        }

        .aq-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .aq-form-full {
          grid-column: 1 / -1;
        }

        .aq-f-group label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: 6px;
        }

        .aq-f-group input,
        .aq-f-group select,
        .aq-f-group textarea {
          width: 100%;
          padding: 11px 12px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-soft);
          color: var(--text);
          font-size: 14px;
          font-family: inherit;
          outline: none;
        }

        .aq-f-group textarea {
          min-height: 92px;
          resize: vertical;
        }

        .aq-f-group input:focus,
        .aq-f-group textarea:focus {
          border-color: var(--accent);
        }

        .aq-upload-row {
          display: flex;
          gap: 10px;
          align-items: center;
          flex-wrap: wrap;
        }

        .aq-upload-label {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px dashed var(--accent);
          color: var(--accent);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          background: var(--accent-glow);
        }

        .aq-preview {
          width: 100%;
          max-height: 170px;
          object-fit: cover;
          border-radius: 14px;
          border: 1px solid var(--border);
          margin-top: 10px;
        }

        .aq-modal-foot {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 20px;
        }

        @media (max-width: 1024px) {
          .aq-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .aq-kpi-grid,
          .aq-form-grid {
            grid-template-columns: 1fr;
          }
          .aq-bar-row {
            grid-template-columns: 120px 1fr 64px;
          }
        }
      `}</style>

      <div className="aq-admin-top">
        <div>
          <h1>Admin Panel</h1>
          <p>Aquamanya mahsulotlari va sotuv statistikasini boshqarish markazi</p>
        </div>
        <div className="aq-admin-btns">
          <button className="aq-adm-btn primary" onClick={openAdd}>
            <Plus size={17} /> Yangi mahsulot
          </button>
          <button className="aq-adm-btn ghost" onClick={onLogout}>
            <LogOut size={16} /> Chiqish
          </button>
        </div>
      </div>

      <section className="aq-kpi-grid">
        <motion.div className="aq-kpi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="aq-kpi-icon">
            <Package size={21} />
          </div>
          <div>
            <span>Jami turlar</span>
            <strong>{stats.count} ta</strong>
          </div>
        </motion.div>

        <motion.div className="aq-kpi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div className="aq-kpi-icon">
            <BarChart3 size={21} />
          </div>
          <div>
            <span>Ombordagi zaxira</span>
            <strong>{stats.totalStock} dona</strong>
          </div>
        </motion.div>

        <motion.div className="aq-kpi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="aq-kpi-icon">
            <TrendingUp size={21} />
          </div>
          <div>
            <span>Jami sotilgan</span>
            <strong>{stats.totalSales} dona</strong>
          </div>
        </motion.div>

        <motion.div className="aq-kpi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="aq-kpi-icon">
            <DollarSign size={21} />
          </div>
          <div>
            <span>Umumiy tushum</span>
            <strong>{new Intl.NumberFormat('uz-UZ').format(stats.totalRevenue)}</strong>
          </div>
        </motion.div>
      </section>

      {topChart.length > 0 && (
        <section className="aq-panel-card">
          <div className="aq-panel-head">
            <div className="aq-panel-title">
              <BarChart3 size={19} color="var(--accent)" />
              Eng ko‘p sotilgan baliqlar statistikasi
            </div>
          </div>
          <div className="aq-bars">
            {topChart.map((item) => (
              <div key={item.id} className="aq-bar-row">
                <div className="aq-bar-name">{item.name}</div>
                <div className="aq-bar-track">
                  <motion.div
                    className="aq-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                </div>
                <div className="aq-bar-val">{item.sales} dona</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="aq-panel-card">
        <div className="aq-panel-head">
          <div className="aq-panel-title">
            <Package size={19} color="var(--accent)" />
            Mahsulotlar ro‘yxati ({filtered.length})
          </div>
          <div className="aq-adm-search">
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Mahsulot qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="aq-table-wrap">
          <table className="aq-table">
            <thead>
              <tr>
                <th>Mahsulot</th>
                <th>Narxi</th>
                <th>Zaxira</th>
                <th>Sotuv</th>
                <th>Reyting</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="aq-prod-cell">
                      <img className="aq-thumb" src={item.image} alt={item.name} />
                      <div>
                        <div className="aq-prod-name">{item.name}</div>
                        <div className="aq-prod-cat">{item.category}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {formatPrice(item.price)}
                  </td>
                  <td>
                    <span className={`aq-stock-pill ${Number(item.stock) > 10 ? 'ok' : 'low'}`}>
                      {item.stock} dona
                    </span>
                  </td>
                  <td>{item.sales} dona</td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Star size={14} fill="var(--warning)" color="var(--warning)" />
                      {item.rating}
                    </span>
                  </td>
                  <td>
                    <div className="aq-row-actions">
                      <button
                        className="aq-act-btn edit"
                        onClick={() => openEdit(item)}
                        title="Tahrirlash"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        className="aq-act-btn del"
                        onClick={() => setDeleteTarget(item)}
                        title="O‘chirish"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
                    Hech qanday mahsulot topilmadi
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="aq-adm-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.form
              className="aq-adm-modal"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aq-adm-modal-head">
                <h2>{editingId ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}</h2>
                <button
                  type="button"
                  className="aq-act-btn"
                  onClick={() => setModalOpen(false)}
                >
                  <X size={17} />
                </button>
              </div>

              <div className="aq-form-grid">
                <div className="aq-f-group aq-form-full">
                  <label>Mahsulot nomi</label>
                  <input
                    type="text"
                    placeholder="Masalan: Goldfish Oranda"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>

                <div className="aq-f-group">
                  <label>Kategoriya</label>
                  <input
                    type="text"
                    placeholder="Tropik / Hovuz baliqlari"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    required
                  />
                </div>

                <div className="aq-f-group">
                  <label>Narxi (so‘m)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="250000"
                    value={form.price}
                    onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                    required
                  />
                </div>

                <div className="aq-f-group">
                  <label>Ombordagi soni (statistika)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="15"
                    value={form.stock}
                    onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
                    required
                  />
                </div>

                <div className="aq-f-group">
                  <label>Sotilgan soni (statistika)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="40"
                    value={form.sales}
                    onChange={(e) => setForm((p) => ({ ...p, sales: e.target.value }))}
                    required
                  />
                </div>

                <div className="aq-f-group aq-form-full">
                  <label>Reyting (1–5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={form.rating}
                    onChange={(e) => setForm((p) => ({ ...p, rating: e.target.value }))}
                  />
                </div>

                <div className="aq-f-group aq-form-full">
                  <label>Rasm (URL yoki fayl yuklash)</label>
                  <div className="aq-upload-row">
                    <input
                      style={{ flex: 1, minWidth: 200 }}
                      type="text"
                      placeholder="https://... yoki pastdan rasm yuklang"
                      value={form.image}
                      onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                    />
                    <label className="aq-upload-label">
                      <Upload size={15} /> Fayl tanlash
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>
                  {form.image && (
                    <img className="aq-preview" src={form.image} alt="Preview" />
                  )}
                </div>

                <div className="aq-f-group aq-form-full">
                  <label>Opisaniya (tavsif)</label>
                  <textarea
                    placeholder="Baliq haqida batafsil ma’lumot, parvarish sharoitlari..."
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="aq-modal-foot">
                <button
                  type="button"
                  className="aq-adm-btn ghost"
                  onClick={() => setModalOpen(false)}
                >
                  Bekor qilish
                </button>
                <button type="submit" className="aq-adm-btn primary">
                  {editingId ? 'Saqlash' : 'Qo‘shish'}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            className="aq-adm-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeleteTarget(null)}
          >
            <motion.div
              className="aq-adm-modal"
              style={{ maxWidth: 420 }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 style={{ fontSize: 20, marginBottom: 10 }}>Mahsulotni o‘chirasizmi?</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
                <strong>{deleteTarget.name}</strong> katalog va statistikadan butunlay o‘chiriladi.
              </p>
              <div className="aq-modal-foot">
                <button
                  type="button"
                  className="aq-adm-btn ghost"
                  onClick={() => setDeleteTarget(null)}
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  className="aq-adm-btn danger"
                  onClick={confirmDelete}
                >
                  Ha, o‘chirish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}