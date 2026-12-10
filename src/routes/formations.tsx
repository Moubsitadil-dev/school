import type { Route } from './+types/formations';
import { seo } from '@/lib/seo';
import { FormationsHero } from '@/components/formations/formations-hero';
import { Catalogue } from '@/components/formations/catalogue';
import { photos, programs } from '@/data/university';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo(
    { matches, location },
    {
      title: 'Nos formations | Université Horizon',
      description:
        'Explorez les formations de l’Université Horizon, de la licence au doctorat. Recherchez votre parcours parmi sept domaines et préparez votre avenir.',
      image: photos.students,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Nos formations',
        description: 'Programmes de licence, master et doctorat de l’Université Horizon.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: programs.map((program, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: program.title,
            url: `${location.pathname}#${program.id}`,
          })),
        },
      },
    },
  );
}
export default function FormationsPage() {
  return (
    <main>
      <FormationsHero />
      <Catalogue />
    </main>
  );
}
