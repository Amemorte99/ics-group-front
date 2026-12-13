import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';

const SLIDES = ['cybersecurite', 'energie-solaire', 'web-mobile', 'reseaux-telecoms'];
const WORDS = [
    { fr: 'sûres', en: 'secure', ar: 'آمنة' },
    { fr: 'durables', en: 'sustainable', ar: 'مستدامة' },
    { fr: 'performantes', en: 'high-performing', ar: 'عالية الأداء' },
];

const HomeHero = () => {
    const { tx } = useI18n();
    const [slide, setSlide] = useState(0);
    const [word, setWord] = useState(0);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const a = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 3600);
        const b = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2600);
        return () => { clearInterval(a); clearInterval(b); };
    }, []);

    const chips = [
        { icon: 'fas fa-shield-alt', color: '#22e07a', label: { fr: 'Cybersécurité', en: 'Cybersecurity', ar: 'الأمن السيبراني' } },
        { icon: 'fas fa-solar-panel', color: '#ffb020', label: { fr: 'Énergie solaire', en: 'Solar energy', ar: 'الطاقة الشمسية' } },
        { icon: 'fas fa-code', color: '#14d8c4', label: { fr: 'Web & mobile', en: 'Web & mobile', ar: 'ويب وجوال' } },
    ];

    return (
        <section className="hh">
            <div className="hh-bg" aria-hidden="true">
                <span className="blob b1" /><span className="blob b2" /><span className="blob b3" /><span className="grid" />
            </div>
            <div className="hh-wrap">
                <div className="hh-text">
                    <span className="hh-tag"><i className="dot" />{tx({ fr: 'Tchad · France · International', en: 'Chad · France · Worldwide', ar: 'تشاد · فرنسا · حول العالم' })}</span>
                    <h1>
                        {tx({ fr: 'Des solutions ', en: 'Smart solutions that are ', ar: 'حلول ' })}
                        <span className="rot" aria-live="polite">
                            {WORDS.map((w, i) => (<em key={w.fr} className={i === word ? 'on' : ''}>{tx(w)}</em>))}
                        </span>
                        <strong>{tx({ fr: 'pour votre croissance', en: 'for your growth', ar: 'لنمو أعمالكم' })}</strong>
                    </h1>
                    <p>{tx({
                        fr: 'Cybersécurité, énergie solaire, réseaux et développement digital : ICS GROUPE accompagne entreprises et institutions de A à Z.',
                        en: 'Cybersecurity, solar energy, networks and digital development: ICS GROUPE supports businesses and institutions end to end.',
                        ar: 'الأمن السيبراني والطاقة الشمسية والشبكات والتطوير الرقمي: ترافق ICS GROUPE الشركات والمؤسسات من الفكرة إلى التنفيذ.',
                    })}</p>
                    <div className="hh-actions">
                        <Link href="/contact"><a className="hh-btn primary"><span>{tx({ fr: 'Démarrer un projet', en: 'Start a project', ar: 'ابدأ مشروعك' })}</span><i aria-hidden="true">→</i></a></Link>
                        <Link href="/services"><a className="hh-btn ghost">{tx({ fr: 'Découvrir nos services', en: 'Explore our services', ar: 'اكتشف خدماتنا' })}</a></Link>
                    </div>
                    <ul className="hh-chips">
                        {chips.map((c) => (
                            <li key={c.icon}><i className={c.icon} style={{ color: c.color, background: `${c.color}22` }} aria-hidden="true" />{tx(c.label)}</li>
                        ))}
                    </ul>
                </div>

                <div className="hh-visual">
                    <div className="ring r1" aria-hidden="true" /><div className="ring r2" aria-hidden="true" />
                    <div className="hh-card">
                        {SLIDES.map((s, i) => (
                            <img key={s} src={`/images/services/${s}.webp`} alt={i === 0 ? tx({ fr: 'ICS GROUPE, solutions numériques et énergétiques', en: 'ICS GROUPE, digital and energy solutions', ar: 'ICS GROUPE، حلول رقمية وطاقية' }) : ''} width="640" height="480" className={i === slide ? 'on' : ''} />
                        ))}
                    </div>
                    <div className="hh-float f1"><b>12+</b><span>{tx({ fr: "ans d'expérience", en: 'years of experience', ar: 'سنة من الخبرة' })}</span></div>
                    <div className="hh-float f2"><b>98%</b><span>{tx({ fr: 'clients satisfaits', en: 'satisfied clients', ar: 'عملاء راضون' })}</span></div>
                    <div className="hh-float f3"><i className="fas fa-bolt" aria-hidden="true" /><span>{tx({ fr: 'Réponse sous 24 h', en: 'Reply within 24h', ar: 'رد خلال 24 ساعة' })}</span></div>
                </div>
            </div>
            <svg className="hh-cut" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,80 1440,0 1440,80" fill="#fff" /></svg>

            <style jsx>{`
                .hh { position: relative; background: #04120a; color: #fff; overflow: hidden; padding: 150px 0 140px; }
                .hh-bg { position: absolute; inset: 0; }
                .blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: .75; animation: drift 14s ease-in-out infinite; }
                .b1 { width: 520px; height: 520px; background: #00c853; top: -200px; right: -120px; }
                .b2 { width: 420px; height: 420px; background: #14d8c4; bottom: -180px; left: -120px; opacity: .45; animation-delay: -5s; }
                .b3 { width: 300px; height: 300px; background: #c6ff3d; top: 40%; left: 42%; opacity: .22; animation-delay: -9s; }
                .grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 56px 56px; -webkit-mask-image: radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%); mask-image: radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%); }
                .hh-wrap { position: relative; max-width: 1200px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: 1.1fr .9fr; gap: 48px; align-items: center; }
                .hh-text > * { animation: rise .9s cubic-bezier(.2,.7,.2,1) both; }
                .hh-text > *:nth-child(2) { animation-delay: .1s; } .hh-text > *:nth-child(3) { animation-delay: .2s; } .hh-text > *:nth-child(4) { animation-delay: .3s; } .hh-text > *:nth-child(5) { animation-delay: .4s; }
                .hh-tag { display: inline-flex; align-items: center; gap: 10px; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 600; padding: 7px 16px; border-radius: 40px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); }
                .dot { width: 8px; height: 8px; border-radius: 50%; background: #22e07a; box-shadow: 0 0 0 0 rgba(34,224,122,.6); animation: ping 2s infinite; }
                h1 { font-size: clamp(32px, 5vw, 58px); line-height: 1.12; font-weight: 300; margin: 22px 0 18px; color: #fff; }
                h1 strong { font-weight: 800; background: linear-gradient(90deg, #c6ff3d, #22e07a 55%, #14d8c4); -webkit-background-clip: text; background-clip: text; color: transparent; }
                .rot { display: grid; }
                .rot em { grid-area: 1 / 1; font-style: normal; font-weight: 800; color: #22e07a; opacity: 0; transform: translateY(60%); transition: opacity .5s, transform .5s; }
                .rot em.on { opacity: 1; transform: none; }
                p { font-size: 17px; line-height: 1.7; color: rgba(255,255,255,.8); max-width: 540px; margin: 0 0 30px; }
                .hh-actions { display: flex; flex-wrap: wrap; gap: 14px; }
                .hh-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 14px 30px; border-radius: 60px; font-weight: 700; font-size: 15px; text-decoration: none; transition: transform .25s, box-shadow .25s, background .25s; }
                .hh-btn.primary { background: linear-gradient(135deg, #22e07a, #00b248); color: #04120a; box-shadow: 0 12px 34px rgba(34,224,122,.45); }
                .hh-btn.primary i { font-style: normal; transition: transform .25s; }
                .hh-btn.primary:hover { transform: translateY(-3px); box-shadow: 0 18px 44px rgba(34,224,122,.6); }
                .hh-btn.primary:hover i { transform: translateX(5px); }
                .hh-btn.ghost { color: #fff; border: 2px solid rgba(255,255,255,.32); }
                .hh-btn.ghost:hover { background: rgba(255,255,255,.1); transform: translateY(-3px); }
                .hh-chips { list-style: none; padding: 0; margin: 34px 0 0; display: flex; flex-wrap: wrap; gap: 14px; }
                .hh-chips li { display: flex; align-items: center; gap: 10px; font-size: 14px; color: rgba(255,255,255,.9); }
                .hh-chips i { width: 32px; height: 32px; border-radius: 10px; display: grid; place-items: center; font-size: 14px; }
                .hh-visual { position: relative; animation: rise 1s .25s cubic-bezier(.2,.7,.2,1) both; }
                .ring { position: absolute; border-radius: 50%; border: 1px dashed rgba(34,224,122,.45); inset: -34px; animation: spin 30s linear infinite; }
                .r2 { inset: -70px; border-color: rgba(20,216,196,.3); animation-duration: 46s; animation-direction: reverse; }
                .hh-card { position: relative; border-radius: 28px; padding: 14px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.18); box-shadow: 0 30px 80px rgba(0,0,0,.5), 0 0 0 1px rgba(34,224,122,.15); backdrop-filter: blur(8px); aspect-ratio: 4 / 3; }
                .hh-card img { position: absolute; inset: 14px; width: calc(100% - 28px); height: calc(100% - 28px); object-fit: cover; border-radius: 18px; opacity: 0; transform: scale(1.06); transition: opacity 1s, transform 1.6s; }
                .hh-card img.on { opacity: 1; transform: scale(1); }
                .hh-float { position: absolute; background: #fff; color: #04120a; border-radius: 18px; padding: 14px 20px; box-shadow: 0 18px 44px rgba(0,0,0,.4); display: flex; flex-direction: column; animation: bob 5s ease-in-out infinite; }
                .hh-float b { font-size: 28px; line-height: 1; color: #00a844; }
                .hh-float span { font-size: 12px; color: #4b5563; margin-top: 4px; }
                .f1 { left: -26px; bottom: 36px; }
                .f2 { right: -16px; top: 28px; animation-delay: -1.6s; }
                .f3 { right: 30px; bottom: -22px; flex-direction: row; align-items: center; gap: 10px; background: linear-gradient(135deg, #ffb020, #ff8a00); color: #fff; animation-delay: -3s; }
                .f3 i { font-size: 18px; } .f3 span { color: #fff; margin: 0; font-weight: 700; font-size: 13px; }
                .hh-cut { position: absolute; bottom: -1px; left: 0; width: 100%; height: 70px; display: block; }
                @keyframes drift { 0%, 100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.12); } }
                @keyframes rise { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: none; } }
                @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes ping { 70% { box-shadow: 0 0 0 10px rgba(34,224,122,0); } 100% { box-shadow: 0 0 0 0 rgba(34,224,122,0); } }
                @media (max-width: 900px) {
                    .hh { padding: 120px 0 100px; }
                    .hh-wrap { grid-template-columns: 1fr; gap: 56px; }
                    .f1 { left: 8px; } .f2 { right: 8px; } .ring { display: none; }
                }
                @media (max-width: 480px) { .hh-btn { width: 100%; } }
                @media (prefers-reduced-motion: reduce) { .blob, .hh-float, .ring, .dot, .hh-text > *, .hh-visual { animation: none; } }
            `}</style>
        </section>
    );
};

export default HomeHero;
