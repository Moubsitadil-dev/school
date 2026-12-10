import { ArrowUpRight, Clock3, GraduationCap } from 'lucide-react';
import { Link } from 'react-router';
import { CampusImage } from '@/components/campus-image';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import type { Program } from '@/data/university';
export function ProgramCard({ program }: { program: Program }) {
  return (
    <article id={program.id} className="program-card">
      <div className="card-image">
        <CampusImage
          src={program.image}
          alt={`Environnement d’études : ${program.title}`}
          sizes="(min-width: 900px) 30vw, (min-width: 600px) 50vw, 100vw"
        />
        <span className="level-badge">{program.level}</span>
      </div>
      <div className="card-copy">
        <p className="card-domain">{program.domain}</p>
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <div className="card-meta">
          <span>
            <Clock3 size={14} />
            {program.duration}
          </span>
          <span>
            <GraduationCap size={16} />
            Formation initiale
          </span>
        </div>
        <Dialog>
          <DialogTrigger className="card-link">
            En savoir plus <ArrowUpRight size={18} />
          </DialogTrigger>
          <DialogContent className="program-modal">
            <span className="eyebrow">
              {program.level} · {program.duration}
            </span>
            <DialogTitle className="modal-title">{program.title}</DialogTitle>
            <DialogDescription>{program.description}</DialogDescription>
            <h3>Au programme</h3>
            <p>{program.subjects}</p>
            <h3>Perspectives</h3>
            <p>{program.careers}</p>
            <h3>Admission</h3>
            <p>
              {program.level === 'Licence'
                ? 'Baccalauréat ou diplôme équivalent. Étude du dossier selon le parcours.'
                : program.level === 'Master'
                  ? 'Licence ou diplôme équivalent dans un domaine compatible. Admission sur dossier.'
                  : 'Master ou diplôme équivalent, projet de recherche et accord d’une équipe d’encadrement.'}{' '}
              Les modalités définitives sont à confirmer auprès du service des admissions.
            </p>
            <DialogClose asChild>
              <Link
                className="button navy"
                to={`/?formation=${encodeURIComponent(program.title)}#contact`}
              >
                Demander des informations <ArrowUpRight size={17} />
              </Link>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
    </article>
  );
}
