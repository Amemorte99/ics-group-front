import React from 'react';
import SEO from '../SEO';
import Navbar from './Navbar';
import Footer from './Footer';
import PageBannerContent from '../Common/PageBannerContent';
import { useI18n } from '../../lib/i18n';

// Page de texte (politique de confidentialité, conditions d'utilisation) à partir de data/legal.js.
const LegalPage = ({ path, title, caption, content }) => {
  const { tx } = useI18n();

  return (
    <>
      <SEO path={path} />
      <Navbar />
      <PageBannerContent pageTitle={title} pageCaption={caption} />

      <div className="ptb-70">
        <div className="container">
          <div className="main-text-content">
            <p><em>{tx(content.updated)}</em></p>
            <p>{tx(content.intro)}</p>

            {content.sections.map((section, i) => (
              <section key={i}>
                <h3>{i + 1}. {tx(section.title)}</h3>
                {(section.paragraphs || []).map((p, j) => (
                  <p key={j}>{tx(p)}</p>
                ))}
                {section.items && (
                  <ul>
                    {section.items.map((item, j) => (
                      <li key={j}>{tx(item)}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .main-text-content { max-width: 820px; margin: 0 auto; color: #2b3b34; font-size: 16px; line-height: 1.8; }
        .main-text-content :global(h3) { font-size: 22px; font-weight: 800; color: #0b2a1a; margin: 36px 0 10px; padding-top: 24px; border-top: 1px solid #dde8e0; }
        .main-text-content :global(section:first-of-type h3) { border-top: 0; padding-top: 0; }
        .main-text-content :global(p) { color: #44554d; }
        .main-text-content :global(a) { color: #0f7a36; font-weight: 600; }
        .main-text-content :global(ul) { padding-left: 22px; margin: 8px 0 12px; }
        .main-text-content :global(li) { margin-bottom: 6px; color: #44554d; }
      `}</style>
    </>
  );
};

export default LegalPage;
