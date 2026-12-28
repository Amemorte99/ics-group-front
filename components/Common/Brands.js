import React from 'react';
import { useI18n } from '../../lib/i18n';

// Marques et technologies que nous déployons. Texte seul : pas de logos copiés depuis d'autres sites.
const GROUPS = [
  {
    title: { fr: 'Cybersécurité et réseaux', en: 'Cybersecurity and networks', ar: 'الأمن السيبراني والشبكات' },
    brands: ['Fortinet', 'Cisco', 'Huawei', 'Microsoft'],
  },
  {
    title: { fr: 'Énergie solaire', en: 'Solar energy', ar: 'الطاقة الشمسية' },
    brands: ['Victron Energy', 'SolarEdge', 'Schneider Electric'],
  },
];

const Brands = () => {
  const { tx } = useI18n();
  return (
    <section className="brands-area">
      <div className="container">
        <h2>{tx({ fr: 'Les technologies que nous déployons', en: 'The technologies we deploy', ar: 'التقنيات التي ننشرها' })}</h2>
        <p className="lead">
          {tx({
            fr: 'Nous installons et maintenons des solutions des principaux constructeurs, choisies selon votre besoin et votre budget.',
            en: 'We install and maintain solutions from leading manufacturers, chosen to fit your needs and budget.',
            ar: 'نركّب ونصون حلولًا من كبرى الشركات المصنِّعة، تُختار حسب احتياجكم وميزانيتكم.',
          })}
        </p>
        <div className="groups">
          {GROUPS.map((group) => (
            <div key={group.title.fr} className="group">
              <h3>{tx(group.title)}</h3>
              <ul>
                {group.brands.map((brand) => (
                  <li key={brand}>{brand}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .brands-area { padding: 70px 0 20px; }
        h2 { font-size: clamp(26px, 3vw, 34px); font-weight: 800; color: #10201a; margin-bottom: 10px; }
        .lead { color: #44554d; max-width: 640px; margin-bottom: 32px; }
        .groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .group { background: #f5faf6; border: 1px solid #dde8e0; border-radius: 16px; padding: 24px; }
        h3 { font-size: 15px; font-weight: 700; color: #0f7a36; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 16px; }
        ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
        li { background: #fff; border: 1px solid #dde8e0; border-radius: 999px; padding: 10px 18px; font-weight: 700; color: #10201a; }
      `}</style>
    </section>
  );
};

export default Brands;
