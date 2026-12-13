import React, { Component } from 'react';
import { I18nContext } from '../../lib/i18n';

class PageBannerContent extends Component {
    static contextType = I18nContext;

    render() {
        const { tx } = this.context;

        let { pageTitle, pageCaption, image } = this.props;
        const bg = image || '/images/home/hero-vert.webp';

        return (
            <div className="page-title-area ics-banner" style={{ backgroundImage: `url(${bg})` }}>
                <div className="container">
                    <div className="page-title-content">
                        <h2>{tx(pageTitle)}</h2>
                        <p>{tx(pageCaption)}</p>
                    </div>
                </div>
                <style jsx global>{`
                    .page-title-area.ics-banner { background-attachment: scroll; padding-top: 170px; padding-bottom: 90px; }
                    .page-title-area.ics-banner::before { background: linear-gradient(90deg, #0b2a1a 25%, rgba(11, 42, 26, .7)); opacity: .92; }
                    @media (max-width: 767px) { .page-title-area.ics-banner { padding-top: 140px; padding-bottom: 60px; } }
                `}</style>
            </div>
        );
    }
}

export default PageBannerContent;