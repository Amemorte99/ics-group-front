import React, { Component } from 'react';
import { I18nContext } from '../../lib/i18n';

class TeamMember extends Component {
    static contextType = I18nContext;

    render() {
        const { tx } = this.context;
        return (
            <section className="team-area pt-70 pb-50 bg-f7fafd">
                <div className="container">
                    <div className="section-title">
                        <h2>{tx({ fr: 'Rencontrez notre équipe', en: 'Meet our team', ar: 'تعرّفوا على فريقنا' })}</h2>
                        <div className="bar"></div>
                        <p>{tx({ fr: "Une équipe d’experts passionnés et certifiés, basée à N'Djamena, prête à accompagner vos projets en transformation digitale, cybersécurité, énergies renouvelables et réseaux.", en: "A team of passionate, certified experts based in N'Djamena, ready to support your projects in digital transformation, cybersecurity, renewable energy and networks.", ar: 'فريق من الخبراء المتحمسين والمعتمدين مقره إنجامينا، جاهز لمرافقة مشاريعكم في التحول الرقمي والأمن السيبراني والطاقات المتجددة والشبكات.' })}</p>
                    </div>

                    <div className="row">
                        {/* KOI-SONN MANES MANA */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="single-team-member">
                                <div className="member-image">
                                    <div className="member-avatar" aria-hidden="true">KS</div>
                                </div>

                                <div className="member-content">
                                    <h3>Koi-Sonn Manes Mana</h3>
                                    <span>{tx({ fr: 'Architecte Logiciel & Ingénieur Développement', en: 'Software Architect & Development Engineer', ar: 'مهندس برمجيات ومطوّر' })}</span>
                                </div>
                            </div>
                        </div>

                        {/* Abdelfara - Co-Fondateur */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="single-team-member">
                                <div className="member-image">
                                    <div className="member-avatar" aria-hidden="true">A</div>
                                </div>

                                <div className="member-content">
                                    <h3>Abdelfara</h3>
                                    <span>{tx({ fr: 'Comptable & Co-Fondateur', en: 'Accountant & Co-Founder', ar: 'محاسب وشريك مؤسس' })}</span>
                                </div>
                            </div>
                        </div>

                        {/* Adam Hagar - Co-Fondateur */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="single-team-member">
                                <div className="member-image">
                                    <div className="member-avatar" aria-hidden="true">AH</div>
                                </div>

                                <div className="member-content">
                                    <h3>Adam Hagar</h3>
                                    <span>{tx({ fr: 'Ingénieur Informatique & Co-Fondateur', en: 'Computer Engineer & Co-Founder', ar: 'مهندس معلوماتية وشريك مؤسس' })}</span>
                                </div>
                            </div>
                        </div>

                        {/* Frank */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="single-team-member">
                                <div className="member-image">
                                    <div className="member-avatar" aria-hidden="true">F</div>
                                </div>

                                <div className="member-content">
                                    <h3>Frank</h3>
                                    <span>{tx({ fr: 'Ingénieur Réseau', en: 'Network Engineer', ar: 'مهندس شبكات' })}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            <style jsx>{`
                    .member-avatar { display:flex; align-items:center; justify-content:center; height:200px; background:linear-gradient(135deg,#0b2a1a,#0f7a36); color:#fff; font-size:56px; font-weight:800; letter-spacing:2px; border-radius:8px 8px 0 0; }
                `}</style>
            </section>
        );
    }
}

export default TeamMember;