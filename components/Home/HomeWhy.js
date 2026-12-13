import React from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';

const POINTS = [
    { fr: 'Des experts en cybersécurité, énergie et développement dans la même équipe', en: 'Cybersecurity, energy and development experts in one team', ar: 'خبراء في الأمن السيبراني والطاقة والتطوير ضمن فريق واحد' },
    { fr: 'Un seul interlocuteur, de l’audit à la maintenance', en: 'One point of contact, from audit to maintenance', ar: 'جهة اتصال واحدة من التدقيق إلى الصيانة' },
    { fr: 'Des solutions adaptées au contexte africain et international', en: 'Solutions adapted to the African and international context', ar: 'حلول تناسب السياق الأفريقي والدولي' },
    { fr: 'Un support réactif et un suivi après la livraison', en: 'Responsive support and follow-up after delivery', ar: 'دعم سريع ومتابعة بعد التسليم' },
];

const CLIENTS = [
    { name: 'SHT Tchad', src: '/images/sht.jpeg' },
    { name: 'CFAO Equipment Tchad', src: '/images/CFAO-Motor-TCHAD.jpg' },
    { name: 'CPA Tchad', src: '/images/logo-cpa-1.png' },
];

const HomeWhy = () => {
    const { tx } = useI18n();
    return (
        <section className="why" aria-labelledby="why-title">
            <div className="wrap">
                <figure>
                    <img src="/images/home/professionnels.webp" alt={tx({ fr: 'Deux professionnels consultent une tablette dans un hall d’entreprise', en: 'Two professionals reviewing a tablet in a company lobby', ar: 'محترفان يراجعان جهازًا لوحيًا في ردهة شركة' })} width="1170" height="780" loading="lazy" />
                </figure>
                <div className="txt">
                    <h2 id="why-title">{tx({ fr: 'Un partenaire qui reste après la mise en service', en: 'A partner that stays after go-live', ar: 'شريك يبقى بعد التشغيل' })}</h2>
                    <ul>
                        {POINTS.map((p) => (<li key={p.fr}>{tx(p)}</li>))}
                    </ul>
                    <Link href="/about-us"><a className="link">{tx({ fr: 'Découvrir ICS GROUPE', en: 'About ICS GROUPE', ar: 'تعرّف على ICS GROUPE' })}</a></Link>
                </div>
            </div>

            <div className="wrap trust">
                <p>{tx({ fr: 'Ils nous font confiance', en: 'They trust us', ar: 'يثقون بنا' })}</p>
                <ul>
                    {CLIENTS.map((c) => (<li key={c.name}><img src={c.src} alt={c.name} height="48" loading="lazy" /></li>))}
                </ul>
            </div>

            <style jsx>{`
                .why { background: #fff; padding: 24px 24px 88px; }
                .wrap { max-width: 1200px; margin: 0 auto; }
                .wrap:first-child { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
                figure { margin: 0; border-radius: 20px; overflow: hidden; box-shadow: 0 24px 54px rgba(11,42,26,.18); }
                figure img { width: 100%; height: auto; display: block; }
                h2 { font-size: clamp(26px, 3.2vw, 38px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.15; color: #10201A; margin: 0 0 24px; text-wrap: balance; }
                .txt ul { list-style: none; margin: 0 0 26px; padding: 0; }
                .txt li { position: relative; padding-inline-start: 34px; margin-bottom: 14px; font-size: 17px; line-height: 1.55; color: #2B3B34; }
                .txt li::before { content: ''; position: absolute; inset-inline-start: 0; top: 3px; width: 22px; height: 22px; border-radius: 50%; background: #22C55E; }
                .txt li::after { content: ''; position: absolute; inset-inline-start: 7px; top: 8px; width: 8px; height: 5px; border-left: 2.5px solid #062313; border-bottom: 2.5px solid #062313; transform: rotate(-45deg); }
                .link { font-weight: 700; color: #0F7A36; text-decoration: underline; text-underline-offset: 4px; min-height: 44px; display: inline-flex; align-items: center; }
                .link:focus-visible { outline: 3px solid #F5A100; outline-offset: 3px; }
                .trust { margin-top: 64px; padding-top: 32px; border-top: 1px solid #DDE8E0; display: flex; align-items: center; gap: 32px; flex-wrap: wrap; }
                .trust p { margin: 0; font-weight: 700; color: #44554D; font-size: 15px; }
                .trust ul { list-style: none; margin: 0; padding: 0; display: flex; align-items: center; gap: 40px; flex-wrap: wrap; }
                .trust img { height: 48px; width: auto; max-width: 160px; object-fit: contain; display: block; filter: grayscale(1); opacity: .8; transition: filter .2s, opacity .2s; }
                .trust img:hover { filter: none; opacity: 1; }
                @media (max-width: 900px) { .wrap:first-child { grid-template-columns: 1fr; gap: 32px; } .why { padding: 8px 16px 56px; } }
            `}</style>
        </section>
    );
};

export default HomeWhy;
