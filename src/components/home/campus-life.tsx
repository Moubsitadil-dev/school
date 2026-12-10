import { ArrowUpRight, BookOpen, Dumbbell, Users, MessagesSquare } from 'lucide-react';
import { CampusImage } from '@/components/campus-image';
import { photos } from '@/data/university';
export function CampusLife() {
  return (
    <section id="vie-campus" className="campus-section section-rail">
      <div className="campus-heading">
        <p className="eyebrow">BIEN PLUS QU’UN LIEU D’ÉTUDES</p>
        <h2>
          Un campus.
          <br />
          Mille façons de grandir.
        </h2>
        <p>Les rencontres, les passions et les projets font aussi partie de votre parcours.</p>
      </div>
      <div className="campus-main">
        <CampusImage
          src={photos.library}
          alt="Bibliothèque universitaire lumineuse avec des espaces de lecture"
          sizes="(min-width: 900px) 55vw, 100vw"
        />
        <div className="campus-overlay">
          <BookOpen size={24} />
          <h3>Un espace pour apprendre, ensemble.</h3>
          <p>Bibliothèque, ressources et espaces de travail.</p>
        </div>
      </div>
      <div className="campus-activities">
        <div>
          <Dumbbell />
          <h3>Sport & équilibre</h3>
          <p>Se dépasser, partager et trouver son rythme.</p>
        </div>
        <div>
          <Users />
          <h3>Clubs étudiants</h3>
          <p>Faire vivre ses passions et s’engager dans des projets.</p>
        </div>
        <div>
          <MessagesSquare />
          <h3>Événements & conférences</h3>
          <p>Rencontrer des idées et ouvrir le dialogue.</p>
        </div>
      </div>
      <a className="arrow-link" href="#contact">
        Parlons de votre vie sur le campus <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
