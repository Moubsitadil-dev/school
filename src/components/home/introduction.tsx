import { ArrowUpRight } from 'lucide-react';
import { CampusImage } from '@/components/campus-image';
import { photos } from '@/data/university';
export function Introduction() {
  return (
    <>
      <section
        className="stats-band"
        aria-label="Chiffres clés de démonstration, à valider par l’université"
        title="Chiffres de démonstration à valider avant publication"
      >
        <div>
          <strong>
            12 000<span>+</span>
          </strong>
          <p>Étudiants</p>
        </div>
        <div>
          <strong>
            60<span>+</span>
          </strong>
          <p>Formations</p>
        </div>
        <div>
          <strong>
            450<span>+</span>
          </strong>
          <p>Enseignants</p>
        </div>
        <div>
          <strong>
            80<span>+</span>
          </strong>
          <p>Partenaires universitaires</p>
        </div>
        <small className="stats-note">Chiffres de présentation à valider par l’université.</small>
      </section>
      <section id="a-propos" className="intro-section section-rail">
        <div className="intro-image">
          <CampusImage
            src={photos.campus}
            alt="Une architecture ouverte sur la cour du campus"
            sizes="(min-width: 900px) 45vw, 100vw"
          />
          <div className="image-caption">
            Un campus ouvert sur le monde <ArrowUpRight size={20} />
          </div>
          <span className="image-corner" />
        </div>
        <div className="intro-copy">
          <p className="eyebrow">L’UNIVERSITÉ HORIZON</p>
          <h2>
            Un lieu de savoir.
            <br />
            Un monde de possibilités.
          </h2>
          <p>
            À l’Université Horizon, nous croyons que l’éducation transforme les trajectoires. Notre
            université réunit enseignement, recherche et engagement pour accompagner chaque étudiant
            vers son avenir.
          </p>
          <div className="values-list">
            <div>
              <span>01</span>
              <p>
                <strong>Notre mission</strong>Transmettre les connaissances et développer les
                talents.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <strong>Notre vision</strong>Former des citoyens éclairés, capables de faire évoluer
                le monde.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <strong>Nos valeurs</strong>Excellence, ouverture, responsabilité et égalité des
                chances.
              </p>
            </div>
          </div>
          <a className="arrow-link" href="#vie-campus">
            Découvrez la vie à Horizon <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
