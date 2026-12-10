import { useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { programs, domains } from '@/data/university';
import { useListFilter } from '@/hooks/use-list-filter';
import { ProgramCard } from '@/components/program-card';
export function Catalogue() {
  const filter = useListFilter({
    items: programs,
    searchText: (p) => p.title,
    categoryOf: (p) => p.domain,
  });
  const [level, setLevel] = useState('all');
  const results = filter.matches.filter((p) => level === 'all' || p.level === level);
  function reset() {
    filter.reset();
    setLevel('all');
  }
  return (
    <section id="catalogue" className="catalogue-section section-rail">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TROUVEZ VOTRE VOIE</p>
          <h2>Un parcours pour chaque ambition.</h2>
        </div>
        <SlidersHorizontal size={25} />
      </div>
      <div className="filter-bar">
        <label className="search-label">
          <span>Rechercher une formation</span>
          <div>
            <Search size={19} />
            <input
              type="search"
              value={filter.query}
              onChange={(e) => filter.setQuery(e.target.value)}
              placeholder="Nom de la formation…"
            />
          </div>
        </label>
        <label>
          <span>Domaine d’études</span>
          <select
            value={filter.category || 'all'}
            onChange={(e) => filter.setCategory(e.target.value === 'all' ? null : e.target.value)}
          >
            <option value="all">Tous les domaines</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Niveau d’études</span>
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="all">Tous les niveaux</option>
            <option>Licence</option>
            <option>Master</option>
            <option>Doctorat</option>
          </select>
        </label>
      </div>
      <div className="results-meta">
        <p aria-live="polite">
          <strong>{results.length}</strong> formation{results.length > 1 ? 's' : ''} à découvrir
        </p>
        {(filter.isFiltered || level !== 'all') && (
          <button onClick={reset} className="text-link">
            Réinitialiser les filtres
          </button>
        )}
      </div>
      {results.length === 0 ? (
        <div className="empty-state">
          <Search size={34} />
          <h3>Aucune formation ne correspond à votre recherche.</h3>
          <p>Essayez un autre nom ou élargissez vos filtres.</p>
          <button className="button navy" onClick={reset}>
            Voir toutes les formations
          </button>
        </div>
      ) : (
        domains.map((domain) => {
          const items = results.filter((p) => p.domain === domain);
          return (
            items.length > 0 && (
              <div className="domain-group" key={domain}>
                <h3 className="domain-heading">
                  {domain}
                  <span>{items.length.toString().padStart(2, '0')}</span>
                </h3>
                <div className="program-grid">
                  {items.map((p) => (
                    <ProgramCard key={p.id} program={p} />
                  ))}
                </div>
              </div>
            )
          );
        })
      )}
      <div className="orientation-banner">
        <div>
          <h3>Besoin d’aide pour choisir ?</h3>
          <p>Échangez avec notre équipe et construisons ensemble votre projet d’études.</p>
        </div>
        <Link className="button navy" to="/#contact">
          Parler à un conseiller <ArrowUpRight size={17} />
        </Link>
      </div>
      <p className="demo-note">
        Catalogue de présentation : intitulés, contenus et modalités d’admission à confirmer auprès
        de l’université.
      </p>
    </section>
  );
}
