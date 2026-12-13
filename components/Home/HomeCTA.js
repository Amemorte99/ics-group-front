import React from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import { CONTACT } from '../../lib/site';

const digits = CONTACT.phone.replace(/\D/g, '');

const HomeCTA = () => {
    const { tx } = useI18n();
    const channels = [
        { href: `tel:+${digits}`, label: { fr: 'Appeler', en: 'Call', ar: 'اتصال' }, value: CONTACT.phone, ltr: true },
        { href: `https://wa.me/${digits}`, label: { fr: 'WhatsApp', en: 'WhatsApp', ar: 'واتساب' }, value: { fr: 'Écrire un message', en: 'Send a message', ar: 'أرسل رسالة' }, external: true },
        { href: `mailto:${CONTACT.email}`, label: { fr: 'E-mail', en: 'Email', ar: 'البريد' }, value: CONTACT.email, ltr: true },
    ];
    return (
        <section className="cta" aria-labelledby="cta-title">
            <div className="box">
                <div className="intro">
                    <h2 id="cta-title">{tx({ fr: 'Parlons de votre projet', en: 'Let’s talk about your project', ar: 'لنتحدّث عن مشروعكم' })}</h2>
                    <p>{tx({ fr: 'Choisissez le canal qui vous convient. Réponse sous 24 h, du lundi au samedi.', en: 'Pick the channel that suits you. Reply within 24 hours, Monday to Saturday.', ar: 'اختاروا القناة المناسبة. نردّ خلال 24 ساعة من الاثنين إلى السبت.' })}</p>
                    <Link href="/contact"><a className="form">{tx({ fr: 'Remplir le formulaire de contact', en: 'Use the contact form', ar: 'تعبئة نموذج الاتصال' })}</a></Link>
                </div>
                <ul>
                    {channels.map((c) => (
                        <li key={c.href}>
                            <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                                <strong>{tx(c.label)}</strong>
                                <span dir={c.ltr ? 'ltr' : undefined}>{typeof c.value === 'string' ? c.value : tx(c.value)}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <style jsx>{`
                .cta { background: #fff; padding: 72px 24px 88px; }
                .box { max-width: 1200px; margin: 0 auto; background: linear-gradient(90deg, #0B2A1A 35%, rgba(11,42,26,.78) 100%), url('/images/home/monde.webp') center / cover no-repeat, #0B2A1A; color: #fff; border-radius: 24px; padding: 48px; display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px; align-items: center; }
                h2 { font-size: clamp(26px, 3.2vw, 38px); font-weight: 800; letter-spacing: -0.02em; margin: 0 0 12px; color: #fff; }
                p { margin: 0 0 18px; font-size: 17px; line-height: 1.6; color: #C6DDCF; max-width: 440px; }
                .form { color: #4ADE80; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; min-height: 44px; display: inline-flex; align-items: center; }
                ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
                a:focus-visible { outline: 3px solid #F5A100; outline-offset: 3px; }
                li a { display: flex; flex-direction: column; gap: 2px; padding: 14px 20px; min-height: 64px; justify-content: center; border-radius: 12px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: #fff; text-decoration: none; transition: background .2s, border-color .2s; }
                li a:hover { background: rgba(34,197,94,.18); border-color: #22C55E; }
                li strong { font-size: 13px; color: #9ADBB0; letter-spacing: .02em; }
                li span { font-size: 17px; font-weight: 700; word-break: break-word; }
                @media (max-width: 860px) { .box { grid-template-columns: 1fr; padding: 32px 22px; } .cta { padding: 48px 16px 64px; } }
            `}</style>
        </section>
    );
};

export default HomeCTA;
