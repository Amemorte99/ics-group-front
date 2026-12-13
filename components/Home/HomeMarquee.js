import React from 'react';
import { useI18n } from '../../lib/i18n';

const ITEMS = [
    { c: '#22e07a', fr: 'Cybersécurité', en: 'Cybersecurity', ar: 'الأمن السيبراني' },
    { c: '#ffb020', fr: 'Énergie solaire', en: 'Solar energy', ar: 'الطاقة الشمسية' },
    { c: '#14d8c4', fr: 'Réseaux & télécoms', en: 'Networks & telecoms', ar: 'الشبكات والاتصالات' },
    { c: '#c6ff3d', fr: 'Développement web', en: 'Web development', ar: 'تطوير الويب' },
    { c: '#22e07a', fr: 'Data & analyse', en: 'Data & analytics', ar: 'البيانات والتحليل' },
    { c: '#ffb020', fr: 'Marketing digital', en: 'Digital marketing', ar: 'التسويق الرقمي' },
    { c: '#14d8c4', fr: 'Formation & conseil', en: 'Training & consulting', ar: 'التدريب والاستشارات' },
];

const HomeMarquee = () => {
    const { tx } = useI18n();
    const row = (key) => ITEMS.map((i) => (
        <span className="pill" key={`${key}-${i.fr}`}><i style={{ background: i.c }} />{tx(i)}</span>
    ));
    return (
        <div className="mq" aria-hidden="true">
            <div className="track">{row('a')}{row('b')}</div>
            <style jsx>{`
                .mq { overflow: hidden; padding: 34px 0 6px; background: #fff; }
                .track { display: flex; gap: 14px; width: max-content; animation: scroll 38s linear infinite; }
                .mq:hover .track { animation-play-state: paused; }
                .mq :global(.pill) { display: inline-flex; align-items: center; gap: 10px; padding: 10px 22px; border-radius: 40px; background: #f4faf6; border: 1px solid #dcefe1; font-weight: 600; font-size: 14px; color: #0b2415; white-space: nowrap; }
                .mq :global(.pill) :global(i) { width: 10px; height: 10px; border-radius: 50%; }
                @keyframes scroll { to { transform: translateX(-50%); } }
                @media (prefers-reduced-motion: reduce) { .track { animation: none; } }
            `}</style>
        </div>
    );
};

export default HomeMarquee;
