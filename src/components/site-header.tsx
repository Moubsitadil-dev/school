import { Link, NavLink } from 'react-router';
import { ArrowUpRight, Landmark, Menu, X } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';
export function SiteHeader() {
  const menu = useDisclosure();
  return (
    <>
      <div className="utility-bar">
        <span>Le savoir ouvre de nouveaux horizons.</span>
        <a href="/#contact">
          Une question ? Parlons de votre avenir <ArrowUpRight size={13} />
        </a>
      </div>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Université Horizon — Accueil">
          <Landmark size={39} strokeWidth={1.4} />
          <span>
            UNIVERSITÉ<strong>HORIZON</strong>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/formations">Formations</NavLink>
          <Link to="/#a-propos">À propos</Link>
          <Link to="/#actualites">Actualités</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
        <Link className="button navy header-cta" to="/formations">
          Découvrir nos formations <ArrowUpRight size={16} />
        </Link>
        <button
          {...menu.triggerProps}
          className="menu-button"
          aria-label={menu.isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {menu.isOpen ? <X /> : <Menu />}
        </button>
        {menu.isOpen && (
          <nav {...menu.panelProps} className="mobile-nav" aria-label="Navigation mobile">
            {[
              ['/', 'Accueil'],
              ['/formations', 'Formations'],
              ['/#a-propos', 'À propos'],
              ['/#actualites', 'Actualités'],
              ['/#contact', 'Contact'],
            ].map(([to, label]) => (
              <Link key={label} to={to} onClick={menu.close}>
                {label}
              </Link>
            ))}
            <Link to="/formations" onClick={menu.close} className="button navy">
              Découvrir nos formations
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
