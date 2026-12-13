import React from 'react';
import { useI18n } from '../../lib/i18n';
import Reveal from './Reveal';

const STEPS = [
    { c: '#00c853', icon: 'fas fa-comments', title: { fr: 'Écoute', en: 'Listen', ar: 'الاستماع' }, text: { fr: 'Nous cernons vos besoins, vos contraintes et vos objectifs.', en: 'We understand your needs, constraints and goals.', ar: 'نفهم احتياجاتكم وقيودكم وأهدافكم.' } },
    { c: '#14d8c4', icon: 'fas fa-drafting-compass', title: { fr: 'Conception', en: 'Design', ar: 'التصميم' }, text: { fr: 'Une solution sur mesure, chiffrée et planifiée.', en: 'A tailor-made, costed and scheduled solution.', ar: 'حل مخصص بتكلفة وجدول زمني واضحين.' } },
    { c: '#ffb020', icon: 'fas fa-rocket', title: { fr: 'Déploiement', en: 'Delivery', ar: 'التنفيذ' }, text: { fr: 'Installation, tests et mise en service sans surprise.', en: 'Installation, testing and go-live without surprises.', ar: 'تركيب واختبار وتشغيل دون مفاجآت.' } },
    { c: '#7cb500', icon: 'fas fa-headset', title: { fr: 'Suivi', en: 'Support', ar: 'المتابعة' }, text: { fr: 'Maintenance, formation et accompagnement dans la durée.', en: 'Maintenance, training and long-term support.', ar: 'صيانة وتدريب ومرافقة على المدى الطويل.' } },
];

const HomeProcess = () => {
    const { tx } = useI18n();
    return (
        <section className="pr">
            <div className="pr-wrap">
                <Reveal className="head">
                    <span className="tag">{tx({ fr: 'Notre méthode', en: 'Our method', ar: 'منهجيتنا' })}</span>
                    <h2>{tx({ fr: 'Du premier échange à la ', en: 'From first call to ', ar: 'من أول تواصل إلى ' })}<strong>{tx({ fr: 'mise en service', en: 'go-live', ar: 'التشغيل' })}</strong></h2>
                </Reveal>
                <ol>
                    {STEPS.map((s, i) => (
                        <Reveal as="li" key={s.title.fr} delay={i * 140} className="step" from="up">
                            <span className="ico" style={{ '--c': s.c }}><i className={s.icon} aria-hidden="true" /><b>{i + 1}</b></span>
                            <h3>{tx(s.title)}</h3>
                            <p>{tx(s.text)}</p>
                        </Reveal>
                    ))}
                </ol>
            </div>
            <style jsx>{`
                .pr { padding: 80px 24px; background: linear-gradient(180deg, #fff 0%, #f1fbf4 100%); }
                .pr-wrap { max-width: 1200px; margin: 0 auto; }
                .pr-wrap :global(.head) { text-align: center; margin-bottom: 54px; }
                .tag { display: inline-block; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; font-weight: 700; color: #b26a00; background: #fff1d6; padding: 6px 16px; border-radius: 40px; }
                h2 { font-size: clamp(26px, 3.8vw, 42px); font-weight: 300; color: #04120a; margin: 16px 0 0; }
                h2 strong { font-weight: 800; background: linear-gradient(90deg, #ff8a00, #ffb020); -webkit-background-clip: text; background-clip: text; color: transparent; }
                ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; position: relative; }
                ol::before { content: ''; position: absolute; top: 38px; left: 12%; right: 12%; height: 3px; background: repeating-linear-gradient(90deg, #b9e3c6 0 10px, transparent 10px 20px); }
                ol :global(.step) { text-align: center; position: relative; }
                .ico { position: relative; width: 78px; height: 78px; margin: 0 auto 18px; border-radius: 26px; display: grid; place-items: center; font-size: 28px; color: #fff; background: var(--c); box-shadow: 0 14px 30px color-mix(in srgb, var(--c) 45%, transparent); transition: transform .4s cubic-bezier(.2,.7,.2,1); }
                ol :global(.step):hover .ico { transform: translateY(-8px) rotate(-6deg) scale(1.06); }
                .ico b { position: absolute; top: -10px; right: -10px; width: 28px; height: 28px; border-radius: 50%; background: #04120a; color: #fff; font-size: 13px; display: grid; place-items: center; border: 3px solid #fff; }
                h3 { font-size: 20px; font-weight: 700; color: #04120a; margin: 0 0 8px; }
                p { font-size: 15px; line-height: 1.6; color: #5b6770; margin: 0; }
                @media (max-width: 900px) { ol { grid-template-columns: repeat(2, 1fr); } ol::before { display: none; } }
                @media (max-width: 520px) { ol { grid-template-columns: 1fr; } .pr { padding: 56px 16px; } }
            `}</style>
        </section>
    );
};

export default HomeProcess;
