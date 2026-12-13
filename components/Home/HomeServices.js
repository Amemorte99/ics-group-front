import React from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import Reveal from './Reveal';

const ITEMS = [
    { href: '/services/cybersecurite', img: 'cybersecurite', c: '#00c853', title: { fr: 'Cybersécurité', en: 'Cybersecurity', ar: 'الأمن السيبراني' }, text: { fr: 'Audit, protection des données et résilience face aux cybermenaces.', en: 'Audit, data protection and resilience against cyber threats.', ar: 'تدقيق وحماية للبيانات وصمود أمام التهديدات السيبرانية.' } },
    { href: '/services/energie', img: 'energie-solaire', c: '#ffa000', title: { fr: 'Énergie solaire', en: 'Solar energy', ar: 'الطاقة الشمسية' }, text: { fr: 'Installation, maintenance et optimisation énergétique.', en: 'Installation, maintenance and energy optimisation.', ar: 'تركيب وصيانة وتحسين لاستهلاك الطاقة.' } },
    { href: '/services/web', img: 'web-mobile', c: '#00b8a9', title: { fr: 'Web & mobile', en: 'Web & mobile', ar: 'الويب والجوال' }, text: { fr: 'Sites performants, applications et solutions sur mesure.', en: 'High-performance sites, apps and custom solutions.', ar: 'مواقع عالية الأداء وتطبيقات وحلول مخصصة.' } },
    { href: '/services/reseaux', img: 'reseaux-telecoms', c: '#2e9d3a', title: { fr: 'Réseaux & télécoms', en: 'Networks & telecoms', ar: 'الشبكات والاتصالات' }, text: { fr: 'Interconnexion fiable et maintenance des infrastructures.', en: 'Reliable interconnection and infrastructure maintenance.', ar: 'ربط موثوق وصيانة للبنى التحتية.' } },
    { href: '/services/data', img: 'data-analysis', c: '#7cb500', title: { fr: 'Data & analyse', en: 'Data & analytics', ar: 'البيانات والتحليل' }, text: { fr: 'Bases de données, tableaux de bord et aide à la décision.', en: 'Databases, dashboards and decision support.', ar: 'قواعد بيانات ولوحات متابعة ودعم القرار.' } },
    { href: '/services/marketing', img: 'marketing-digital', c: '#ff7043', title: { fr: 'Marketing digital', en: 'Digital marketing', ar: 'التسويق الرقمي' }, text: { fr: 'Visibilité, référencement et campagnes qui convertissent.', en: 'Visibility, SEO and campaigns that convert.', ar: 'حضور وتحسين محركات البحث وحملات فعّالة.' } },
];

const HomeServices = () => {
    const { tx } = useI18n();
    return (
        <section className="sv" aria-labelledby="home-services-title">
            <div className="sv-wrap">
                <Reveal as="header">
                    <span className="tag">{tx({ fr: 'Nos expertises', en: 'Our expertise', ar: 'خبراتنا' })}</span>
                    <h2 id="home-services-title">
                        {tx({ fr: 'Tout ce qu’il faut pour ', en: 'Everything you need to ', ar: 'كل ما تحتاجونه ل' })}
                        <strong>{tx({ fr: 'avancer en confiance', en: 'move forward with confidence', ar: 'المضي بثقة' })}</strong>
                    </h2>
                </Reveal>
                <div className="grid">
                    {ITEMS.map((s, i) => (
                        <Reveal key={s.href} delay={(i % 3) * 110} className="cell">
                            <Link href={s.href}>
                                <a className="card" style={{ '--c': s.c }}>
                                    <div className="pic"><img src={`/images/services/${s.img}.webp`} alt="" width="400" height="300" loading="lazy" /><span className="num">{String(i + 1).padStart(2, '0')}</span></div>
                                    <h3>{tx(s.title)}</h3>
                                    <p>{tx(s.text)}</p>
                                    <span className="more">{tx({ fr: 'En savoir plus', en: 'Learn more', ar: 'اعرف المزيد' })} <i aria-hidden="true">→</i></span>
                                </a>
                            </Link>
                        </Reveal>
                    ))}
                </div>
                <Reveal className="all">
                    <Link href="/services"><a className="btn">{tx({ fr: 'Voir tous les services', en: 'See all services', ar: 'عرض كل الخدمات' })}</a></Link>
                </Reveal>
            </div>
            <style jsx>{`
                .sv { padding: 70px 24px 80px; background: #fff; }
                .sv-wrap { max-width: 1200px; margin: 0 auto; }
                .sv-wrap :global(header) { text-align: center; margin-bottom: 46px; }
                .tag { display: inline-block; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; font-weight: 700; color: #00a844; background: #e3f9ec; padding: 6px 16px; border-radius: 40px; }
                h2 { font-size: clamp(28px, 4vw, 44px); font-weight: 300; color: #04120a; margin: 16px 0 0; line-height: 1.2; }
                h2 strong { font-weight: 800; background: linear-gradient(90deg, #00a844, #14d8c4); -webkit-background-clip: text; background-clip: text; color: transparent; }
                .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
                .grid :global(.cell) { display: flex; }
                .card { position: relative; display: flex; flex-direction: column; width: 100%; background: #fff; border-radius: 24px; padding: 16px 16px 26px; border: 1px solid #e4efe7; box-shadow: 0 8px 28px rgba(4,18,10,.06); text-decoration: none; overflow: hidden; transition: transform .4s cubic-bezier(.2,.7,.2,1), box-shadow .4s, border-color .4s; }
                .card::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 5px; background: var(--c); transform: scaleX(0); transform-origin: left; transition: transform .5s; }
                .card:hover { transform: translateY(-10px); border-color: var(--c); box-shadow: 0 26px 56px color-mix(in srgb, var(--c) 28%, transparent); }
                .card:hover::before { transform: scaleX(1); }
                .pic { position: relative; border-radius: 16px; overflow: hidden; background: #0b2415; }
                .pic img { width: 100%; height: auto; display: block; transition: transform .8s cubic-bezier(.2,.7,.2,1); }
                .card:hover .pic img { transform: scale(1.09); }
                .num { position: absolute; top: 12px; left: 12px; font-weight: 800; font-size: 13px; padding: 5px 11px; border-radius: 20px; background: var(--c); color: #fff; }
                h3 { font-size: 21px; font-weight: 700; color: #04120a; margin: 20px 8px 6px; }
                p { font-size: 15px; line-height: 1.6; color: #5b6770; margin: 0 8px 16px; flex: 1; }
                .more { margin: 0 8px; font-weight: 700; color: var(--c); font-size: 14px; }
                .more i { font-style: normal; display: inline-block; transition: transform .3s; }
                .card:hover .more i { transform: translateX(7px); }
                .sv-wrap :global(.all) { text-align: center; margin-top: 46px; }
                .btn { display: inline-block; padding: 14px 36px; border-radius: 60px; font-weight: 700; color: #fff; background: linear-gradient(135deg, #00a844, #14d8c4); text-decoration: none; box-shadow: 0 12px 30px rgba(0,168,68,.3); transition: transform .25s, box-shadow .25s; }
                .btn:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,168,68,.45); }
                @media (max-width: 992px) { .grid { grid-template-columns: repeat(2, 1fr); } }
                @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } .sv { padding: 50px 16px 56px; } }
            `}</style>
        </section>
    );
};

export default HomeServices;
