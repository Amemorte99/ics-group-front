import React from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';

const ITEMS = [
    { href: '/services/cybersecurite', size: 'xl', photo: '/images/home/securite-supervision.webp', title: { fr: 'Cybersécurité', en: 'Cybersecurity', ar: 'الأمن السيبراني' }, text: { fr: 'Audit, protection des données, supervision et réponse aux incidents.', en: 'Audit, data protection, monitoring and incident response.', ar: 'تدقيق وحماية للبيانات ومراقبة واستجابة للحوادث.' } },
    { href: '/services/energie', size: 'xl', photo: '/images/home/solaire-ferme.webp', title: { fr: 'Énergie solaire', en: 'Solar energy', ar: 'الطاقة الشمسية' }, text: { fr: 'Étude, installation et maintenance de systèmes photovoltaïques.', en: 'Design, installation and maintenance of photovoltaic systems.', ar: 'دراسة وتركيب وصيانة أنظمة الطاقة الشمسية.' } },
    { href: '/services/web', size: 'sm', photo: '/images/home/developpement.webp', title: { fr: 'Web et mobile', en: 'Web & mobile', ar: 'الويب والجوال' }, text: { fr: 'Sites et applications sur mesure.', en: 'Custom websites and apps.', ar: 'مواقع وتطبيقات حسب الطلب.' } },
    { href: '/services/reseaux', size: 'sm', photo: '/images/home/fibre-brassage.webp', title: { fr: 'Réseaux et télécoms', en: 'Networks & telecoms', ar: 'الشبكات والاتصالات' }, text: { fr: 'Câblage, Wi-Fi, interconnexion de sites.', en: 'Cabling, Wi-Fi, site interconnection.', ar: 'كابلات وواي فاي وربط المواقع.' } },
    { href: '/services/data', size: 'sm', photo: '/images/home/baie-serveurs.webp', title: { fr: 'Données et analyse', en: 'Data & analytics', ar: 'البيانات والتحليل' }, text: { fr: 'Bases de données et tableaux de bord.', en: 'Databases and dashboards.', ar: 'قواعد بيانات ولوحات متابعة.' } },
    { href: '/services/marketing', size: 'md', img: 'marketing-digital', title: { fr: 'Marketing digital', en: 'Digital marketing', ar: 'التسويق الرقمي' }, text: { fr: 'Référencement, réseaux sociaux et campagnes mesurables.', en: 'SEO, social media and measurable campaigns.', ar: 'تحسين محركات البحث ومنصات التواصل وحملات قابلة للقياس.' } },
    { href: '/services/consulting', size: 'md', photo: '/images/home/equipe-unie.webp', title: { fr: 'Conseil et formation', en: 'Consulting & training', ar: 'الاستشارات والتدريب' }, text: { fr: 'Accompagnement de vos équipes et transfert de compétences.', en: 'Support for your teams and skills transfer.', ar: 'مرافقة فرقكم ونقل المهارات.' } },
];

const HomeServices = () => {
    const { tx } = useI18n();
    return (
        <section className="sv" aria-labelledby="home-services-title">
            <div className="wrap">
                <div className="head">
                    <h2 id="home-services-title">{tx({ fr: 'Ce que nous faisons pour vous', en: 'What we do for you', ar: 'ما نقدّمه لكم' })}</h2>
                    <Link href="/services"><a className="all">{tx({ fr: 'Voir tous les services', en: 'All services', ar: 'كل الخدمات' })}</a></Link>
                </div>
                <ul className="bento">
                    {ITEMS.map((s) => (
                        <li key={s.href} className={s.size}>
                            <Link href={s.href}>
                                <a className="tile" aria-label={tx(s.title)}>
                                    <div className="pic">
                                        <img src={s.photo || `/images/services/${s.img}.webp`} alt="" width="640" height="420" loading="lazy" />
                                    </div>
                                    <div className="txt">
                                        <h3>{tx(s.title)}</h3>
                                        <p>{tx(s.text)}</p>
                                        <span className="go">{tx({ fr: 'Découvrir', en: 'Discover', ar: 'اكتشف' })}<i aria-hidden="true" /></span>
                                    </div>
                                </a>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <style jsx>{`
                .sv { background: #fff; padding: 88px 24px; }
                .wrap { max-width: 1200px; margin: 0 auto; }
                .head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; margin-bottom: 32px; }
                h2 { font-size: clamp(28px, 3.4vw, 40px); font-weight: 800; letter-spacing: -0.02em; color: #10201A; margin: 0; }
                .all { font-weight: 700; color: #0F7A36; text-decoration: underline; text-underline-offset: 4px; min-height: 44px; display: inline-flex; align-items: center; }
                .bento { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, 1fr); gap: 20px; }
                .bento li { display: flex; min-width: 0; }
                .xl { grid-column: span 3; } .sm { grid-column: span 2; } .md { grid-column: span 3; }
                .tile { position: relative; display: flex; flex-direction: column; width: 100%; border-radius: 18px; overflow: hidden; text-decoration: none; background: #F5FAF6; border: 1px solid #DDE8E0; transition: border-color .2s, box-shadow .2s; }
                .tile:hover, .tile:focus-visible { border-color: #0F7A36; box-shadow: 0 14px 34px rgba(15,122,54,.14); }
                .tile:focus-visible { outline: 3px solid #F5A100; outline-offset: 3px; }
                .pic { overflow: hidden; background: #0B2A1A; }
                .pic img { width: 100%; height: auto; display: block; aspect-ratio: 16 / 9; object-fit: cover; transition: transform .6s cubic-bezier(.2,.7,.2,1); }
                .tile:hover .pic img { transform: scale(1.05); }
                .xl .pic img { aspect-ratio: 16 / 8; }
                .txt { padding: 20px 22px 24px; display: flex; flex-direction: column; flex: 1; }
                .xl .txt { background: #0B2A1A; }
                h3 { font-size: 20px; font-weight: 800; color: #10201A; margin: 0 0 6px; letter-spacing: -0.01em; }
                p { margin: 0 0 14px; font-size: 15px; line-height: 1.55; color: #44554D; flex: 1; }
                .xl h3 { color: #fff; font-size: 24px; } .xl p { color: #C6DDCF; }
                .go { font-weight: 700; font-size: 15px; color: #0F7A36; display: inline-flex; align-items: center; gap: 8px; }
                .xl .go { color: #4ADE80; }
                .go i { width: 16px; height: 2px; background: currentColor; position: relative; transition: width .25s; }
                .go i::after { content: ''; position: absolute; right: 0; top: -3px; width: 7px; height: 7px; border-top: 2px solid currentColor; border-right: 2px solid currentColor; transform: rotate(45deg); }
                .tile:hover .go i { width: 28px; }
                @media (max-width: 900px) { .xl, .md { grid-column: span 6; } .sm { grid-column: span 3; } }
                @media (max-width: 560px) { .sm { grid-column: span 6; } .sv { padding: 56px 16px; } }
                @media (prefers-reduced-motion: reduce) { .pic img, .go i { transition: none; } }
            `}</style>
        </section>
    );
};

export default HomeServices;
