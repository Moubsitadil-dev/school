import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, GraduationCap, MoveDown } from 'lucide-react';
import { CampusImage } from '@/components/campus-image';
import { photos } from '@/data/university';
export function Hero() {
  return (
    <section className="home-hero">
      <CampusImage
        src={photos.campus}
        alt="Bâtiment universitaire en pierre et cour arborée du campus"
        eager
        className="hero-photo"
      />
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="eyebrow light">
          <span /> LE SAVOIR POUR AMBITION
        </p>
        <h1>
          Construisez votre avenir
          <br />
          avec l’Université <em>Horizon.</em>
        </h1>
        <p className="hero-description">
          Une formation d’excellence, un esprit d’ouverture et un campus vivant. Ensemble, donnons
          de la perspective à vos ambitions.
        </p>
        <div className="hero-actions">
          <Link to="/formations" className="button gold">
            Découvrir nos formations <ArrowUpRight size={18} />
          </Link>
          <a href="#a-propos" className="button outlined">
            En savoir plus <ArrowRight size={18} />
          </a>
        </div>
      </div>
      <div className="hero-baseline">
        <span>
          <GraduationCap size={20} /> Apprendre. S’engager. Construire.
        </span>
        <a href="#a-propos">
          Explorez votre futur campus <MoveDown size={16} />
        </a>
      </div>
      <div className="hero-stamp">
        <span>VOTRE AVENIR</span>
        <strong>commence ici.</strong>
        <ArrowUpRight size={27} />
      </div>
    </section>
  );
}
