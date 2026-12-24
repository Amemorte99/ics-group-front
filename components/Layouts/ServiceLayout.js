import { useRouter } from "next/router";
import SEO from "../SEO";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageBannerContent from "../Common/PageBannerContent";
import Head from "next/head";
import { PAGE_SEO } from "../../lib/seoPages";
import { useI18n } from "../../lib/i18n";
import { SITE_URL, SITE_NAME } from "../../lib/site";
import SERVICE_PHOTOS from "../../lib/servicePhotos";

// title/caption (français) servent de repli ; les textes des trois langues viennent de lib/seoPages.js.
const ServiceLayout = ({ title, caption, children }) => {
  const router = useRouter();
  const copy = PAGE_SEO[router.pathname] || {};
  const { tx } = useI18n();
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: tx(copy.title) || title,
    description: tx(copy.description) || caption,
    url: `${SITE_URL}${router.pathname}`,
    provider: { '@id': `${SITE_URL}/#organization`, '@type': 'Organization', name: SITE_NAME },
    areaServed: [{ '@type': 'Country', name: 'Tchad' }, { '@type': 'City', name: "N'Djamena" }],
  };

  return (
    <>
      <SEO breadcrumb={[{ name: PAGE_SEO["/services"].heading, path: "/services" }, { name: copy.heading || title }]} />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      </Head>
      <Navbar />

      <PageBannerContent
        pageTitle={copy.heading || title}
        pageCaption={copy.caption || caption}
        image={SERVICE_PHOTOS[router.pathname.split('/').pop()]}
      />

      {children}

      <Footer />
    </>
  );
};

export default ServiceLayout;
