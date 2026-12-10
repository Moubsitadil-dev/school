import { ArrowUpRight } from 'lucide-react';
export function Admissions() {
  return (
    <section id="admission" className="admission-section">
      <div className="admission-graphic" aria-hidden="true">
        H
      </div>
      <div className="section-rail admission-inner">
        <div>
          <p className="eyebrow light">LE PROCHAIN CHAPITRE, C’EST LE VÔTRE</p>
          <h2>
            Et si votre avenir
            <br />
            commençait à Horizon ?
          </h2>
          <p>
            Notre équipe vous accompagne pour choisir votre parcours
            <br />
            et préparer votre candidature.
          </p>
        </div>
        <a href="/?objet=Admission#contact" className="button gold">
          Candidater maintenant <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
