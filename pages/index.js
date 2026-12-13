// pages/index.js
import React, { Component } from 'react';
import SEO from '../components/SEO';
import { I18nContext } from '../lib/i18n';
import Navbar from '../components/Layouts/Navbar';
import HomeHero from '../components/Home/HomeHero';
import HomeStats from '../components/Home/HomeStats';
import HomeServices from '../components/Home/HomeServices';
import HomeWhy from '../components/Home/HomeWhy';
import HomeCTA from '../components/Home/HomeCTA';
import WhatsAppButton from '../components/Home/WhatsAppButton';
import HomeProcess from '../components/Home/HomeProcess';
import CustomersFeedback from '../components/Common/CustomersFeedback';
import BlogCard from '../components/Common/BlogCard';
import Footer from '../components/Layouts/Footer';
import Rates from '../components/Rates/Rates';
import PortfolioContent from '../components/portfolio/PortfolioContent';

class Index extends Component {
    static contextType = I18nContext;

    render() {
        const { tx } = this.context;
        return (
            <>
                <SEO
                    home
                    title={{ fr: 'ICS GROUPE | Cybersécurité, énergie solaire et digital — Tchad, France, international', en: 'ICS GROUPE | Cybersecurity, solar energy and digital — Chad, France, worldwide', ar: 'ICS GROUPE | الأمن السيبراني والطاقة الشمسية والخدمات الرقمية — تشاد وفرنسا وحول العالم' }}
                    description={{ fr: "ICS GROUPE accompagne entreprises et institutions au Tchad, en France et à l'international : cybersécurité, énergies renouvelables, développement web et transformation digitale.", en: 'ICS GROUPE supports businesses and institutions in Chad, France and worldwide: cybersecurity, renewable energy, web development and digital transformation.', ar: 'ترافق ICS GROUPE الشركات والمؤسسات في تشاد وفرنسا وحول العالم: الأمن السيبراني والطاقات المتجددة وتطوير المواقع والتحول الرقمي.' }}
                    keywords={{ fr: "ICS GROUPE, cybersécurité Tchad, cybersécurité France, énergie solaire N'Djamena, développement web Afrique, transformation digitale, audit sécurité informatique", en: "ICS GROUPE, cybersecurity Chad, cybersecurity France, solar energy N'Djamena, web development Africa, digital transformation, IT security audit", ar: "ICS GROUPE، الأمن السيبراني تشاد، الطاقة الشمسية إنجامينا، تطوير المواقع أفريقيا، التحول الرقمي، تدقيق أمن المعلومات" }}
                    path="/"
                />

                {/* ============================================
                    CONTENU DE LA PAGE
                    ============================================ */}
                <a className="skip-link" href="#contenu">{tx({ fr: 'Aller au contenu', en: 'Skip to content', ar: 'انتقل إلى المحتوى' })}</a>
                <Navbar />
                <main id="contenu">

                <HomeHero />
                <HomeStats />
                <HomeServices />
                <HomeWhy />
                <HomeProcess />

                {/* Réalisations (masquées s'il n'y en a pas) */}
                <PortfolioContent limit={6} hideWhenEmpty />

                {/* Témoignages (masqués s'il n'y en a pas) */}
                <CustomersFeedback />

                <HomeCTA />
                </main>
                <WhatsAppButton />

                <Footer />

                {/* ============================================
                    STYLES CSS
                    ============================================ */}
                <style jsx>{`
                    /* ============================================
                       CONTAINER
                    ============================================ */
                    .container {
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 0 24px;
                    }

                    /* ============================================
                       SECTION HEADER
                    ============================================ */
                    .section-header {
                        text-align: center;
                        padding: 40px 0 20px;
                    }

                    .section-tag {
                        display: inline-block;
                        font-size: 13px;
                        font-weight: 600;
                        color: #4CAF50;
                        text-transform: uppercase;
                        letter-spacing: 1.5px;
                        margin-bottom: 8px;
                    }

                    .section-title {
                        font-size: clamp(28px, 4vw, 40px);
                        font-weight: 700;
                        color: #0A0A2E;
                        margin-bottom: 12px;
                    }

                    .section-subtitle {
                        font-size: 16px;
                        color: #6b7280;
                        max-width: 600px;
                        margin: 0 auto 24px;
                    }

                    /* ============================================
                       PORTFOLIO CTA
                    ============================================ */
                    .portfolio-cta {
                        text-align: center;
                        padding: 8px 0 64px;
                    }

                    .btn-outline {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        padding: 12px 32px;
                        border-radius: 60px;
                        font-size: 15px;
                        font-weight: 600;
                        color: #1B5E20;
                        background: transparent;
                        border: 2px solid #4CAF50;
                        cursor: pointer;
                        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        text-decoration: none;
                        gap: 10px;
                    }

                    .btn-outline:hover {
                        background: #4CAF50;
                        color: #fff;
                        transform: translateY(-3px);
                        box-shadow: 0 8px 30px rgba(76, 175, 80, 0.25);
                    }

                    .btn-content {
                        display: inline-flex;
                        align-items: center;
                        gap: 10px;
                    }

                    .btn-content svg {
                        transition: transform 0.3s ease;
                    }

                    .btn-outline:hover .btn-content svg {
                        transform: translateX(4px);
                    }

                    /* ============================================
                       SR-ONLY - Accessibilité
                    ============================================ */
                    .skip-link { position: absolute; left: -9999px; top: 8px; z-index: 2000; background: #fff; color: #0B2A1A; padding: 10px 16px; border-radius: 8px; font-weight: 700; }
                    .skip-link:focus { left: 8px; outline: 3px solid #F5A100; }

                    .sr-only {
                        position: absolute !important;
                        width: 1px !important;
                        height: 1px !important;
                        padding: 0 !important;
                        margin: -1px !important;
                        overflow: hidden !important;
                        clip: rect(0, 0, 0, 0) !important;
                        border: 0 !important;
                    }

                    /* ============================================
                       RESPONSIVE
                    ============================================ */
                    @media (max-width: 768px) {
                        .section-header {
                            padding: 30px 0 10px;
                        }

                        .section-title {
                            font-size: 24px;
                        }

                        .section-subtitle {
                            font-size: 14px;
                            padding: 0 16px;
                        }

                        .btn-outline {
                            padding: 10px 24px;
                            font-size: 14px;
                            width: 100%;
                            justify-content: center;
                        }

                        .portfolio-cta {
                            width: 100%;
                            padding: 0 16px;
                        }
                    }
                `}</style>
            </>
        );
    }
}

export default Index;