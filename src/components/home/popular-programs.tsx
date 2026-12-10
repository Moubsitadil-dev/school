import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { programs } from '@/data/university';
import { ProgramCard } from '@/components/program-card';
export function PopularPrograms() {
  return (
    <section className="popular-section">
      <div className="section-rail">
        <div className="section-heading">
          <div>
            <p className="eyebrow">UN PARCOURS À VOTRE IMAGE</p>
            <h2>Vos ambitions, nos formations.</h2>
          </div>
          <Link className="arrow-link" to="/formations">
            Voir toutes nos formations <ArrowUpRight size={18} />
          </Link>
        </div>
        <p className="section-description">
          Des connaissances solides, des expériences concrètes et de nouvelles perspectives.
        </p>
        <div className="program-grid">
          {programs.slice(0, 3).map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}
