import { Link } from 'react-router';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CampusImage } from '@/components/campus-image';
import { photos } from '@/data/university';
export function FormationsHero() {
  return (
    <section className="formations-hero">
      <CampusImage
        src={photos.students}
        alt="Étudiants travaillant ensemble dans une bibliothèque universitaire"
        eager
        className="hero-photo"
      />
      <div className="hero-shade" />
      <div className="formations-hero-copy">
        <div className="breadcrumb">
          <Link to="/">Accueil</Link>
          <ArrowRight size={13} />
          <span>Nos formations</span>
        </div>
        <p className="eyebrow light">UNE AMBITION, UN PARCOURS</p>
        <h1>
          Découvrez
          <br />
          nos <em>formations.</em>
        </h1>
        <p>
          Explorez nos programmes académiques et trouvez le parcours qui correspond à vos ambitions.
        </p>
        <a href="#catalogue" className="button gold">
          Explorer les programmes <ArrowRight size={17} />
        </a>
      </div>
      <div className="formations-badge">
        <BookOpen size={26} />
        <span>
          <strong>7 domaines d’études</strong>Licence · Master · Doctorat
        </span>
      </div>
    </section>
  );
}
