import React from 'react';
import { useI18n } from '../../lib/i18n';

const STEPS = [
    { title: { fr: 'Échange', en: 'Discovery', ar: 'التواصل' }, text: { fr: 'Nous écoutons votre besoin et vos contraintes, sans engagement.', en: 'We listen to your needs and constraints, with no commitment.', ar: 'نستمع لاحتياجاتكم وقيودكم دون أي التزام.' } },
    { title: { fr: 'Devis', en: 'Quote', ar: 'العرض' }, text: { fr: 'Vous recevez une proposition chiffrée et planifiée sous 24 h.', en: 'You receive a costed, scheduled proposal within 24 hours.', ar: 'تتلقون عرضًا مفصّلًا بالتكلفة والجدول خلال 24 ساعة.' } },
    { title: { fr: 'Mise en service', en: 'Delivery', ar: 'التنفيذ' }, text: { fr: 'Installation, tests et formation de vos équipes.', en: 'Installation, testing and training of your teams.', ar: 'تركيب واختبار وتدريب لفرقكم.' } },
    { title: { fr: 'Suivi', en: 'Support', ar: 'المتابعة' }, text: { fr: 'Maintenance et assistance dans la durée.', en: 'Ongoing maintenance and assistance.', ar: 'صيانة ودعم على المدى الطويل.' } },
];

const HomeProcess = () => {
    const { tx } = useI18n();
    return (
        <section className="pr" aria-labelledby="process-title">
            <div className="wrap">
                <h2 id="process-title">{tx({ fr: 'Comment nous travaillons', en: 'How we work', ar: 'كيف نعمل' })}</h2>
                <ol>
                    {STEPS.map((s, i) => (
                        <li key={s.title.fr}>
                            <span className="n" aria-hidden="true">{i + 1}</span>
                            <h3>{tx(s.title)}</h3>
                            <p>{tx(s.text)}</p>
                        </li>
                    ))}
                </ol>
            </div>
            <style jsx>{`
                .pr { background: #F5FAF6; padding: 80px 24px; border-top: 1px solid #DDE8E0; border-bottom: 1px solid #DDE8E0; }
                .wrap { max-width: 1200px; margin: 0 auto; }
                h2 { font-size: clamp(26px, 3.2vw, 38px); font-weight: 800; letter-spacing: -0.02em; color: #10201A; margin: 0 0 40px; }
                ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; counter-reset: s; }
                li { position: relative; padding-top: 22px; border-top: 3px solid #DDE8E0; }
                li:first-child { border-top-color: #22C55E; }
                .n { position: absolute; top: -17px; inset-inline-start: 0; width: 30px; height: 30px; border-radius: 50%; background: #0B2A1A; color: #fff; font-weight: 800; font-size: 14px; display: grid; place-items: center; box-shadow: 0 0 0 5px #F5FAF6; }
                h3 { font-size: 19px; font-weight: 800; color: #10201A; margin: 0 0 6px; }
                p { margin: 0; font-size: 15px; line-height: 1.6; color: #44554D; max-width: 28ch; }
                @media (max-width: 900px) { ol { grid-template-columns: repeat(2, 1fr); row-gap: 40px; } }
                @media (max-width: 520px) { ol { grid-template-columns: 1fr; } .pr { padding: 56px 16px; } }
            `}</style>
        </section>
    );
};

export default HomeProcess;
