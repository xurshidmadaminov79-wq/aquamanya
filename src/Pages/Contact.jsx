import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return;
    showToast('Xabaringiz yuborildi! Tez orada bog‘lanamiz.');
    setForm({ name: '', phone: '', message: '' });
  };

  const infoItems = [
    { icon: MapPin, label: 'Manzil', value: 'Toshkent shahri, Chilonzor tumani' },
    { icon: Phone, label: 'Telefon', value: '+998 90 123 45 67' },
    { icon: Mail, label: 'Elektron pochta', value: 'info@aquamanya.uz' },
    { icon: Clock, label: 'Ish vaqti', value: 'Har kuni, 09:00 – 20:00' },
  ];

  return (
    <div className="aq-contact">
      <style>{`
        .aq-contact {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .aq-contact-head h1 {
          font-size: clamp(28px, 4vw, 38px);
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--text);
        }

        .aq-contact-head p {
          margin-top: 6px;
          font-size: 15px;
          color: var(--text-muted);
        }

        .aq-contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 24px;
          align-items: start;
        }

        .aq-info-stack {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .aq-info-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 20px;
          border-radius: 18px;
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .aq-info-icon {
          width: 44px;
          height: 44px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          color: var(--accent);
          background: var(--accent-glow);
          flex-shrink: 0;
        }

        .aq-info-card span {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .aq-info-card strong {
          font-size: 15px;
          color: var(--text);
        }

        .aq-form-card {
          padding: 28px;
          border-radius: 24px;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .aq-form-title {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 20px;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 18px;
        }

        .aq-c-field {
          margin-bottom: 15px;
        }

        .aq-c-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 6px;
        }

        .aq-c-field input,
        .aq-c-field textarea {
          width: 100%;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--bg-soft);
          color: var(--text);
          padding: 12px 14px;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .aq-c-field textarea {
          min-height: 120px;
          resize: vertical;
        }

        .aq-c-field input:focus,
        .aq-c-field textarea:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-glow);
        }

        .aq-send-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: none;
          border-radius: 14px;
          padding: 13px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          cursor: pointer;
          box-shadow: 0 10px 24px var(--accent-glow);
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .aq-send-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.07);
        }

        @media (max-width: 860px) {
          .aq-contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="aq-contact-head">
        <h1>Bog‘lanish</h1>
        <p>Savolingiz yoki buyurtmangiz bormi? Bizga xabar qoldiring.</p>
      </div>

      <div className="aq-contact-grid">
        <div className="aq-info-stack">
          {infoItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="aq-info-card"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <div className="aq-info-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.form
          className="aq-form-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="aq-form-title">
            <MessageSquare size={20} color="var(--accent)" />
            Xabar yuborish
          </div>

          <div className="aq-c-field">
            <label htmlFor="c-name">Ismingiz</label>
            <input
              id="c-name"
              type="text"
              placeholder="Masalan: Azizbek"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>

          <div className="aq-c-field">
            <label htmlFor="c-phone">Telefon raqamingiz</label>
            <input
              id="c-phone"
              type="tel"
              placeholder="+998 90 000 00 00"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              required
            />
          </div>

          <div className="aq-c-field">
            <label htmlFor="c-msg">Xabar matni</label>
            <textarea
              id="c-msg"
              placeholder="Qaysi baliq turi sizni qiziqtirmoqda?"
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              required
            />
          </div>

          <button type="submit" className="aq-send-btn">
            <Send size={17} /> Yuborish
          </button>
        </motion.form>
      </div>
    </div>
  );
}