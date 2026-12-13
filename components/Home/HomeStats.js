import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../lib/i18n';

const STATS = [
    { value: 12, suffix: '+', label: { fr: "ans d'expérience", en: 'years of experience', ar: 'سنة من الخبرة' } },
    { value: 150, suffix: '+', label: { fr: 'clients accompagnés', en: 'clients supported', ar: 'عميل رافقناه' } },
    { value: 98, suffix: ' %', label: { fr: 'de clients satisfaits', en: 'client satisfaction', ar: 'نسبة رضا العملاء' } },
    { value: 3, suffix: '', label: { fr: 'continents desservis', en: 'continents served', ar: 'قارات نخدمها' } },
];

const Counter = ({ to, run }) => {
    const [n, setN] = useState(to);
    useEffect(() => {
        if (!run) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let raf; const start = performance.now();
        const tick = (now) => {
            const p = Math.min((now - start) / 1200, 1);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [run, to]);
    return <>{n}</>;
};

const HomeStats = () => {
    const { tx } = useI18n();
    const ref = useRef(null);
    const [run, setRun] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined') return undefined;
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.4 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (
        <section className="band" ref={ref} aria-label={tx({ fr: 'ICS GROUPE en chiffres', en: 'ICS GROUPE in numbers', ar: 'ICS GROUPE بالأرقام' })}>
            <dl>
                {STATS.map((s) => (
                    <div key={s.value}>
                        <dt><Counter to={s.value} run={run} />{s.suffix}</dt>
                        <dd>{tx(s.label)}</dd>
                    </div>
                ))}
            </dl>
            <style jsx>{`
                .band { background: #EAF6EE; border-bottom: 1px solid #D5EDDC; }
                dl { max-width: 1200px; margin: 0 auto; padding: 36px 24px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
                dl > div { padding-inline-start: 18px; border-inline-start: 3px solid #22C55E; }
                dt { font-size: clamp(30px, 3.6vw, 42px); font-weight: 800; color: #0B2A1A; line-height: 1.1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
                dd { margin: 4px 0 0; font-size: 15px; color: #44554D; }
                @media (max-width: 700px) { dl { grid-template-columns: repeat(2, 1fr); padding: 28px 16px; } }
            `}</style>
        </section>
    );
};

export default HomeStats;
