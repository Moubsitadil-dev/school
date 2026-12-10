import { Handshake, Award } from 'lucide-react';
import { partners, certifications } from '@/data/university';

export function Partners() {
  return (
    <section className="partners-section section-rail">
      <div className="partners-heading">
        <p className="eyebrow">UN RÉSEAU QUI OUVRIR DES PORTES</p>
        <h2>Des partenaires, des opportunités.</h2>
        <p>
          Entreprises, institutions et partenaires académiques accompagnent nos étudiants vers
          l’emploi et l’international.
        </p>
      </div>
      <div className="partners-grid">
        {partners.map((partner) => (
          <div className="partner-card" key={partner.name}>
            <Handshake size={22} />
            <strong>{partner.name}</strong>
            <span>{partner.field}</span>
          </div>
        ))}
      </div>
      <div className="certifications">
        <div className="certifications-lead">
          <Award size={26} />
          <div>
            <strong>Des certifications reconnues à l’international</strong>
            <p>
              Nos diplômes ouvrent les portes des opportunités professionnelles à travers le monde.
            </p>
          </div>
        </div>
        <div className="certifications-list">
          {certifications.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
