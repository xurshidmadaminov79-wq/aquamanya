import React from 'react';
import { motion } from 'framer-motion';
import { Fish, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="aq-footer">
      <style>{`
        .aq-footer {
          border-top: 1px solid var(--border);
          background: var(--bg-soft);
          margin-top: auto;
          padding: 48px 20px 26px;
        }

        .aq-footer-inner {
          max-width: 1240px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1.2fr;
          gap: 36px;
        }

        .aq-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 20px;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 12px;
        }

        .aq-footer-badge {
          width: 36px;
          height: 36px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7, #14b8a6);
        }

        .aq-footer-desc {
          color: var(--text-muted);
          font-size: 14px;
          max-width: 360px;
          line-height: 1.65;
        }

        .aq-footer-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 14px;
        }

        .aq-footer-links {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .aq-footer-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: none;
          border: none;
          padding: 0;
          color: var(--text-muted);
          font-size: 14px;
          cursor: pointer;
          text-align: left;
          width: fit-content;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .aq-footer-link:hover {
          color: var(--accent);
          transform: translateX(3px);
        }

        .aq-footer-info {
          display: flex;
          flex-direction: column;
          gap: 11px;
          color: var(--text-muted);
          font-size: 14px;
        }

        .aq-footer-info-row {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .aq-footer-bottom {
          max-width: 1240px;
          margin: 34px auto 0;
          padding-top: 20px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          color: var(--text-muted);
          font-size: 13px;
        }

        @media (max-width: 820px) {
          .aq-footer-inner {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>

      <motion.div
        className="aq-footer-inner"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <div className="aq-footer-brand">
            <span className="aq-footer-badge">
              <Fish size={20} />
            </span>
            <span>Aquamanya</span>
          </div>
          <p className="aq-footer-desc">
            Nodir va chiroyli akvarium hamda hovuz baliqlari, zamonaviy parvarish maslahatlari va ishonchli yetkazib berish xizmati.
          </p>
        </div>

        <div>
          <h4 className="aq-footer-title">Sahifalar</h4>
          <div className="aq-footer-links">
            <button className="aq-footer-link" onClick={() => onNavigate('home')}>
              Bosh sahifa <ArrowUpRight size={14} />
            </button>
            <button className="aq-footer-link" onClick={() => onNavigate('catalog')}>
              Katalog <ArrowUpRight size={14} />
            </button>
            <button className="aq-footer-link" onClick={() => onNavigate('about')}>
              Biz haqimizda <ArrowUpRight size={14} />
            </button>
            <button className="aq-footer-link" onClick={() => onNavigate('contact')}>
              Aloqa <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <div>
          <h4 className="aq-footer-title">Bog‘lanish</h4>
          <div className="aq-footer-info">
            <div className="aq-footer-info-row">
              <MapPin size={16} color="var(--accent)" />
              <span>Toshkent shahri, Chilonzor tumani</span>
            </div>
            <div className="aq-footer-info-row">
              <Phone size={16} color="var(--accent)" />
              <span>+998 90 123 45 67</span>
            </div>
            <div className="aq-footer-info-row">
              <Mail size={16} color="var(--accent)" />
              <span>info@aquamanya.uz</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="aq-footer-bottom">
        <span>© {year} Aquamanya. Barcha huquqlar himoyalangan.</span>
        <span>Suv osti go‘zalligi — sizning uyingizda</span>
      </div>
    </footer>
  );
}