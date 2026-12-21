'use client';

import { Plus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function FAQ() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="faq-section section-pad">
      <div className="container faq-grid">
        <div className="faq-header">
          <span className="font-eyebrow faq-eyebrow">
            <span className="faq-eyebrow-line" />
            {t.faq.kicker}
          </span>
          <h2>
            {t.faq.headingLine1}
            <br />
            <em>{t.faq.headingLine2}</em>
          </h2>
        </div>

        <div className="faq-list">
          {t.faq.items.map((item, idx) => (
            <details key={idx} className="faq-item" open={idx === 0}>
              <summary className="faq-question">
                <span>{item.question}</span>
                <Plus size={18} className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
