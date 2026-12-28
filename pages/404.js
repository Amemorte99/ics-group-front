import React from 'react';
import Link from 'next/link';
import Head from 'next/head';
import Navbar from '../components/Layouts/Navbar';
import Footer from '../components/Layouts/Footer';
import { useI18n } from '../lib/i18n';
import { CONTACT } from '../lib/site';

const NotFound = () => {
  const { tx } = useI18n();
  return (
    <>
      <Head>
        <title>{tx({ fr: 'Page introuvable | ICS GROUPE', en: 'Page not found | ICS GROUPE', ar: 'الصفحة غير موجودة | ICS GROUPE' })}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Navbar />

      <main className="nf">
        <div className="container">
          <p className="code">404</p>
          <h1>{tx({ fr: 'Cette page est introuvable', en: 'This page could not be found', ar: 'تعذّر العثور على هذه الصفحة' })}</h1>
          <p className="text">
            {tx({
              fr: "Le lien est peut-être incorrect ou la page a été déplacée. Retrouvez nos services ou contactez-nous directement.",
              en: 'The link may be wrong or the page may have moved. Browse our services or contact us directly.',
              ar: 'ربما الرابط غير صحيح أو نُقلت الصفحة. تصفحوا خدماتنا أو تواصلوا معنا مباشرة.',
            })}
          </p>
          <div className="actions">
            <Link href="/"><a className="primary">{tx({ fr: "Retour à l'accueil", en: 'Back to home', ar: 'العودة إلى الرئيسية' })}</a></Link>
            <Link href="/services"><a className="secondary">{tx({ fr: 'Nos services', en: 'Our services', ar: 'خدماتنا' })}</a></Link>
            <a className="secondary" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
          </div>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .nf { background: radial-gradient(900px 400px at 20% 0%, #14532d 0%, #0b2a1a 60%); color: #fff; padding: 190px 0 110px; text-align: center; }
        .code { font-size: clamp(80px, 16vw, 160px); font-weight: 800; line-height: 1; color: #22c55e; margin: 0 0 8px; }
        h1 { font-size: clamp(26px, 4vw, 40px); font-weight: 800; color: #fff; margin-bottom: 14px; }
        .text { max-width: 520px; margin: 0 auto 32px; color: rgba(255, 255, 255, 0.85); line-height: 1.7; }
        .actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
        .actions a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; border-radius: 10px; font-weight: 700; text-decoration: none; }
        .primary { background: #22c55e; color: #052e16; }
        .secondary { border: 1.5px solid rgba(255, 255, 255, 0.55); color: #fff; }
        .actions a:focus-visible { outline: 3px solid #f5a100; outline-offset: 2px; }
      `}</style>
    </>
  );
};

export default NotFound;
