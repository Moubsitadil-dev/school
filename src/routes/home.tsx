import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero } from '@/components/home/hero';
import { Introduction } from '@/components/home/introduction';
import { PopularPrograms } from '@/components/home/popular-programs';
import { CampusLife } from '@/components/home/campus-life';
import { NewsSection } from '@/components/home/news-section';
import { Partners } from '@/components/home/partners';
import { Admissions } from '@/components/home/admissions';
import { Contact } from '@/components/home/contact';
import { photos } from '@/data/university';
export function meta({ matches, location }: Route.MetaArgs) {
  return seo(
    { matches, location },
    {
      title: 'Université Horizon | Construisez votre avenir',
      description:
        'Découvrez l’Université Horizon : formations, recherche et vie de campus. Un enseignement ouvert sur le monde pour donner du sens à vos ambitions.',
      image: photos.campus,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Université Horizon' },
        {
          '@context': 'https://schema.org',
          '@type': 'CollegeOrUniversity',
          name: 'Université Horizon',
          description: 'Une université tournée vers le savoir, l’ouverture et la responsabilité.',
        },
      ],
    },
  );
}
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Introduction />
      <PopularPrograms />
      <CampusLife />
      <NewsSection />
      <Partners />
      <Admissions />
      <Contact />
    </main>
  );
}
