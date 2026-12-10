import { Link } from 'react-router';
import { Landmark, ArrowUpRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand">
            <Landmark size={40} strokeWidth={1.3} />
            <span>
              UNIVERSITÉ<strong>HORIZON</strong>
            </span>
          </Link>
          <p>
            Le savoir pour ambition.
            <br />
            L’avenir pour horizon.
          </p>
        </div>
        <div>
          <h3>Explorer l’université</h3>
          <Link to="/">Accueil</Link>
          <Link to="/formations">Nos formations</Link>
          <Link to="/#a-propos">À propos</Link>
          <Link to="/#actualites">Actualités et événements</Link>
        </div>
        <div>
          <h3>Votre projet</h3>
          <Link to="/#admission">Admissions</Link>
          <Link to="/#vie-campus">Vie universitaire</Link>
          <Link to="/#contact">
            Contacter notre équipe <ArrowUpRight size={13} />
          </Link>
        </div>
        <div>
          <h3>Restons en contact</h3>
          <p>Campus principal · France</p>
          <p>contact@universite-horizon.example</p>
          <small>Coordonnées de présentation à remplacer par les coordonnées officielles.</small>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Université Horizon</span>
        <div>
          {['Mentions légales', 'Politique de confidentialité'].map((title) => (
            <Dialog key={title}>
              <DialogTrigger className="text-link">{title}</DialogTrigger>
              <DialogContent className="legal-modal">
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>
                  {title === 'Mentions légales'
                    ? 'Site de présentation de l’Université Horizon.'
                    : 'Protection de vos données personnelles.'}
                </DialogDescription>
                {title === 'Mentions légales' ? (
                  <p>
                    Les formations, chiffres, événements et coordonnées présentés constituent un
                    contenu de démonstration à faire valider par l’université avant publication.
                    L’identité juridique de l’éditeur, son adresse, son directeur de publication et
                    ses coordonnées officielles doivent être complétés. Hébergement : Hostinger.
                  </p>
                ) : (
                  <p>
                    Le formulaire recueille votre nom, votre adresse électronique, l’objet et le
                    contenu de votre message pour permettre à l’université de traiter votre demande.
                    Les messages sont enregistrés dans un espace privé et ne sont pas accessibles
                    aux autres visiteurs. N’envoyez pas de document sensible. La durée de
                    conservation, l’identité du responsable du traitement et le contact pour exercer
                    vos droits doivent être précisés par l’université avant publication. Aucun
                    traceur publicitaire n’est ajouté par ce site.
                  </p>
                )}
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </footer>
  );
}
