import { ArrowUpRight } from 'lucide-react';
import { CampusImage } from '@/components/campus-image';
import { news } from '@/data/university';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
export function NewsSection() {
  return (
    <section id="actualites" className="news-section section-rail">
      <div className="section-heading">
        <div>
          <p className="eyebrow">L’HORIZON EN MOUVEMENT</p>
          <h2>À la une de l’université.</h2>
        </div>
        <span className="small-muted">Rencontres, idées et temps forts</span>
      </div>
      <div className="news-list">
        {news.map((item, index) => (
          <article className="news-item" key={item.title}>
            <span className="news-number">0{index + 1}</span>
            <CampusImage src={item.image} alt={item.title} sizes="220px" />
            <div>
              <p className="eyebrow">{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="news-tag">{item.tag}</span>
            </div>
            <Dialog>
              <DialogTrigger className="round-link" aria-label={`Lire : ${item.title}`}>
                <ArrowUpRight />
              </DialogTrigger>
              <DialogContent className="legal-modal">
                <DialogTitle>{item.title}</DialogTitle>
                <DialogDescription>{item.tag}</DialogDescription>
                <p>{item.detail}</p>
                <DialogClose asChild>
                  <a className="button navy" href="#contact">
                    Contacter l’université <ArrowUpRight size={16} />
                  </a>
                </DialogClose>
              </DialogContent>
            </Dialog>
          </article>
        ))}
      </div>
    </section>
  );
}
