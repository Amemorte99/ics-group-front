import React from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import { CONTACT } from '../../lib/site';

const whatsappUrl = `https://wa.me/${CONTACT.phone.replace(/\D/g, '')}`;

const HomeHero = () => {
    const { tx } = useI18n();
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="wrap">
                <div className="copy">
                    <p className="kicker">{tx({ fr: "N'Djamena · Paris · à distance partout dans le monde", en: "N'Djamena · Paris · remote worldwide", ar: 'إنجامينا · باريس · عن بُعد حول العالم' })}</p>
                    <h1 id="hero-title">{tx({ fr: 'Protégez, alimentez et connectez votre entreprise.', en: 'Protect, power and connect your business.', ar: 'احموا شركتكم وزوّدوها بالطاقة واربطوها بالعالم.' })}</h1>
                    <p className="lead">{tx({
                        fr: 'ICS GROUPE conçoit et installe vos solutions de cybersécurité, d’énergie solaire et de réseaux, au Tchad, en France et à l’international.',
                        en: 'ICS GROUPE designs and installs cybersecurity, solar energy and network solutions in Chad, France and worldwide.',
                        ar: 'تصمّم ICS GROUPE وتركّب حلول الأمن السيبراني والطاقة الشمسية والشبكات في تشاد وفرنسا وحول العالم.',
                    })}</p>
                    <div className="actions">
                        <Link href="/contact"><a className="btn primary">{tx({ fr: 'Demander un devis gratuit', en: 'Get a free quote', ar: 'اطلب عرض سعر مجاني' })}</a></Link>
                        <Link href="/services"><a className="btn ghost">{tx({ fr: 'Voir nos services', en: 'See our services', ar: 'تصفّح خدماتنا' })}</a></Link>
                    </div>
                    <p className="direct">
                        {tx({ fr: 'Une question ? ', en: 'A question? ', ar: 'لديكم سؤال؟ ' })}
                        <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} dir="ltr">{CONTACT.phone}</a>
                        {' · '}
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    </p>
                </div>

                <div className="visual">
                    <figure className="main">
                        <img src="/images/home/hero-vert.webp" alt={tx({ fr: 'Flux de lumière verte, symbole de connectivité haut débit', en: 'Streams of green light symbolising high-speed connectivity', ar: 'تدفقات ضوء خضراء ترمز إلى الاتصال عالي السرعة' })} width="1332" height="749" fetchpriority="high" />
                    </figure>
                    <figure className="side">
                        <img src="/images/home/energie-installation.webp" alt={tx({ fr: 'Technicien testant une armoire électrique', en: 'Technician testing an electrical cabinet', ar: 'فني يختبر لوحة كهربائية' })} width="1074" height="806" />
                        <figcaption>{tx({ fr: 'Énergie et installation', en: 'Energy & installation', ar: 'الطاقة والتركيب' })}</figcaption>
                    </figure>
                </div>
            </div>

            <style jsx>{`
                .hero { background: #0B2A1A; color: #fff; padding: 176px 0 104px; position: relative; overflow: hidden; }
                .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 80% at 85% 20%, rgba(34,197,94,.22), transparent 70%); pointer-events: none; }
                .wrap { position: relative; max-width: 1200px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 56px; align-items: center; }
                .kicker { font-size: 14px; color: #9ADBB0; margin: 0 0 18px; letter-spacing: .01em; }
                h1 { font-size: clamp(34px, 4.6vw, 56px); line-height: 1.08; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 20px; color: #fff; text-wrap: balance; }
                .lead { font-size: 18px; line-height: 1.65; color: #D3E6DA; max-width: 520px; margin: 0 0 32px; }
                .actions { display: flex; flex-wrap: wrap; gap: 12px; }
                .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 28px; border-radius: 10px; font-size: 16px; font-weight: 700; text-decoration: none; transition: background .2s, transform .2s, border-color .2s; }
                .btn.primary { background: #22C55E; color: #062313; }
                .btn.primary:hover { background: #4ADE80; transform: translateY(-2px); }
                .btn.ghost { color: #fff; border: 1.5px solid rgba(255,255,255,.45); }
                .btn.ghost:hover { border-color: #fff; background: rgba(255,255,255,.08); }
                .btn:focus-visible, .direct a:focus-visible { outline: 3px solid #F5A100; outline-offset: 3px; }
                .direct { margin: 22px 0 0; font-size: 15px; color: #BBD6C5; }
                .direct a { color: #fff; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
                .visual { position: relative; padding-bottom: 44px; }
                .main { margin: 0; border-radius: 20px; overflow: hidden; box-shadow: 0 30px 70px rgba(0,0,0,.45); aspect-ratio: 16 / 10; background: #0F3D26; }
                .main img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .side { position: absolute; left: -28px; bottom: 0; width: 44%; margin: 0; border-radius: 16px; overflow: hidden; border: 5px solid #0B2A1A; box-shadow: 0 20px 44px rgba(0,0,0,.45); background: #0F3D26; }
                .side img { width: 100%; height: auto; display: block; aspect-ratio: 3 / 2; object-fit: cover; }
                .side figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 22px 14px 10px; font-size: 13px; font-weight: 700; background: linear-gradient(transparent, rgba(5,22,13,.9)); }
                /* Une seule séquence d'entrée au chargement */
                .copy > *, .main, .side { animation: in .7s cubic-bezier(.2,.7,.2,1) both; }
                .copy > :nth-child(2) { animation-delay: .08s; } .copy > :nth-child(3) { animation-delay: .16s; } .copy > :nth-child(4) { animation-delay: .24s; } .copy > :nth-child(5) { animation-delay: .32s; }
                .main { animation-delay: .15s; } .side { animation-delay: .4s; }
                @keyframes in { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
                @media (max-width: 900px) {
                    .hero { padding: 148px 0 64px; }
                    .wrap { grid-template-columns: 1fr; gap: 40px; }
                    .side { left: 12px; }
                }
                @media (max-width: 480px) { .btn { width: 100%; } .lead { font-size: 17px; } }
                @media (prefers-reduced-motion: reduce) { .copy > *, .main, .side { animation: none; } }
            `}</style>
        </section>
    );
};

export default HomeHero;
