import React from 'react';
import { motion } from 'framer-motion';
import {
  Droplets,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function About({ products, onNavigate }) {
  const totalSales = products.reduce((s, p) => s + (Number(p.sales) || 0), 0);

  const pillars = [
    {
      icon: Droplets,
      title: 'Toza muhit va muvozanat',
      desc: 'Har bir akvarium suv tarkibi, pH va harorat bo‘yicha kunlik nazoratda saqlanadi.',
    },
    {
      icon: ShieldCheck,
      title: '14 kunlik karantin kafolati',
      desc: 'Yangi keltirilgan baliqlar faqat to‘liq moslashib, sog‘lomligi tasdiqlangach sotuvga chiqadi.',
    },
    {
      icon: Users,
      title: 'Bepul ekspert maslahati',
      desc: 'Yangi boshlovchilar uchun ham, tajribali kolleksionerlar uchun ham individual yordam beramiz.',
    },
  ];

  const steps = [
    'Sog‘lom va rang-barang baliq turini tanlash',
    'Suv sig‘imi va boshqa baliqlar bilan mosligini tekshirish',
    'Kislorodli maxsus qadoqda xavfsiz yetkazib berish',
    'Keyingi parvarish va ozuqa bo‘yicha doimiy qo‘llab-quvvatlash',
  ];

  return (
    <div className="aq-about">
      <style>{`
        .aq-about {
          display: flex;
          flex-direction: column;
          gap: 44px;
        }

        .aq-about-hero {
          padding: 40px;
          border-radius: 26px;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          display: grid;
          grid-template-columns: 1.3fr 0.7fr;
          gap: 32px;
          align-items: center;
        }

        .aq-about-tag {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          font-weight: 700;
          color: var(--accent);
          margin-bottom: 12px;
        }

        .aq-about-hero h1 {
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 900;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
          color: var(--text);
        }

        .aq-about-hero p {
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.75;
        }

        .aq-about-stats {
          display: grid;
          gap: 12px;
        }

        .aq-about-stat {
          padding: 18px 20px;
          border-radius: 18px;
          background: var(--bg-soft);
          border: 1px solid var(--border);
        }

        .aq-about-stat strong {
          display: block;
          font-size: 28px;
          font-weight: 900;
          color: var(--accent);
        }

        .aq-about-stat span {
          font-size: 13px;
          color: var(--text-muted);
        }

        .aq-pillars {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .aq-pillar {
          padding: 26px;
          border-radius: 22px;
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .aq-pillar-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          color: var(--accent);
          background: var(--accent-glow);
          margin-bottom: 16px;
        }

        .aq-pillar h3 {
          font-size: 18px;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 8px;
        }

        .aq-pillar p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.65;
        }

        .aq-process {
          padding: 32px;
          border-radius: 24px;
          background: var(--surface);
          border: 1px solid var(--border);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          align-items: center;
        }

        .aq-process h2 {
          font-size: 26px;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 10px;
        }

        .aq-process-sub {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.65;
          margin-bottom: 20px;
        }

        .aq-step-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .aq-step-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 16px;
          border-radius: 14px;
          background: var(--bg-soft);
          border: 1px solid var(--border);
          font-size: 14px;
          font-weight: 600;
          color: var(--text);
        }

        .aq-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 14px;
          border: none;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #0ea5e9, #0284c7);
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .aq-about-hero,
          .aq-process {
            grid-template-columns: 1fr;
            padding: 26px;
          }
          .aq-pillars {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="aq-about-hero">
        <div>
          <div className="aq-about-tag">
            <Award size={16} /> Aquamanya tarixi va maqsadi
          </div>
          <h1>Akvarium san’atini har bir xonadon uchun qulay qilamiz</h1>
          <p>
            Aquamanya jamoasi 2021-yildan buyon sog‘lom dekorativ baliqlar yetishtirish va
            yetkazib berish bilan shug‘ullanadi. Biz uchun eng muhimi — mijozlarimiz uzoq yillar
            davomida zavq oladigan tirik va muvozanatli ekotizim yaratishdir.
          </p>
        </div>

        <div className="aq-about-stats">
          <div className="aq-about-stat">
            <strong>{products.length}</strong>
            <span>Katalogdagi faol baliq turlari</span>
          </div>
          <div className="aq-about-stat">
            <strong>{totalSales}+</strong>
            <span>Muvaffaqiyatli yakunlangan sotuvlar</span>
          </div>
        </div>
      </section>

      <section className="aq-pillars">
        {pillars.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className="aq-pillar"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="aq-pillar-icon">
                <Icon size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          );
        })}
      </section>

      <section className="aq-process">
        <div>
          <h2>Biz bilan ishlash qanday kechadi?</h2>
          <p className="aq-process-sub">
            Baliq tanlashdan tortib akvariumingizga joylashtirishgacha bo‘lgan barcha bosqichlarda
            yoningizdamiz.
          </p>
          <button className="aq-cta-btn" onClick={() => onNavigate('catalog')}>
            Katalogga o‘tish <ArrowRight size={16} />
          </button>
        </div>

        <div className="aq-step-list">
          {steps.map((step) => (
            <div key={step} className="aq-step-item">
              <CheckCircle2 size={18} color="var(--success)" />
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}