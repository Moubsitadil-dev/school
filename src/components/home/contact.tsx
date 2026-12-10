import { useSearchParams } from 'react-router';
import { ArrowUpRight, MapPin, Mail, CheckCircle2 } from 'lucide-react';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { pocketbaseClient } from '@/lib/pocketbase-client';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
export function Contact() {
  const [params] = useSearchParams();
  const subject = params.get('formation')
    ? `Informations : ${params.get('formation')}`
    : params.get('objet') || '';
  const form = useFormSubmission({
    submit: (_values, data) => {
      data.set('consent', 'true');
      return pocketbaseClient.collection('horizon_contacts').create(data);
    },
  });
  return (
    <section id="contact" className="contact-section section-rail">
      <div className="contact-copy">
        <p className="eyebrow">ÉCHANGEONS SUR VOTRE PROJET</p>
        <h2>
          Un premier contact.
          <br />
          De nouvelles perspectives.
        </h2>
        <p>
          Une question sur une formation, la vie universitaire ou les admissions ? Notre équipe est
          à votre écoute.
        </p>
        <div className="contact-line">
          <MapPin size={21} />
          <div>
            <strong>Université Horizon</strong>
            <p>
              Campus principal · France
              <br />
              <small>Adresse officielle à compléter</small>
            </p>
          </div>
        </div>
        <div className="contact-line">
          <Mail size={21} />
          <div>
            <strong>Contact de l’université</strong>
            <p>
              contact@universite-horizon.example
              <br />
              <small>Adresse de présentation — utilisez le formulaire</small>
            </p>
          </div>
        </div>
        <p className="social-label">Suivez l’Université Horizon</p>
        <div className="social-links">
          {['LinkedIn', 'Instagram', 'Facebook'].map((name) => (
            <Dialog key={name}>
              <DialogTrigger>
                {name} <ArrowUpRight size={13} />
              </DialogTrigger>
              <DialogContent className="legal-modal">
                <DialogTitle>{name}</DialogTitle>
                <DialogDescription>
                  Le lien du compte officiel de l’Université Horizon sera ajouté prochainement.
                </DialogDescription>
                <p>
                  En attendant, notre formulaire vous permet de joindre l’équipe de l’université.
                </p>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
      <form key={subject} onSubmit={form.onSubmit} className="contact-form">
        <input {...form.honeypotProps} />
        <h3>Comment pouvons-nous vous aider ?</h3>
        <div className="form-row">
          <label>
            Votre nom
            <input
              name="name"
              required
              maxLength={150}
              placeholder="Prénom et nom"
              autoComplete="name"
              aria-invalid={Boolean(form.fieldErrors.name)}
            />
          </label>
          <label>
            Votre adresse e-mail
            <input
              type="email"
              name="email"
              required
              placeholder="vous@exemple.fr"
              autoComplete="email"
              aria-invalid={Boolean(form.fieldErrors.email)}
            />
          </label>
        </div>
        <label>
          Objet de votre demande
          <input
            name="subject"
            key={subject}
            defaultValue={subject}
            required
            maxLength={200}
            placeholder="Formation, admission, vie universitaire…"
            aria-invalid={Boolean(form.fieldErrors.subject)}
          />
        </label>
        <label>
          Votre message
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={4}
            placeholder="Parlez-nous de votre projet…"
            aria-invalid={Boolean(form.fieldErrors.message)}
          />
        </label>
        <label className="consent">
          <input type="checkbox" name="consent" required />
          J’accepte que mes données soient utilisées pour répondre à ma demande.
        </label>
        <button className="button navy" disabled={form.isSubmitting}>
          {form.isSubmitting ? 'Envoi en cours…' : 'Envoyer mon message'}
          <ArrowUpRight size={17} />
        </button>
        <div aria-live="polite">
          {form.isSuccess && (
            <p className="form-success">
              <CheckCircle2 size={18} />
              Votre message a bien été enregistré. Merci pour votre confiance.
            </p>
          )}
          {form.isError && (
            <p className="form-error">
              {form.errorStatus === 429
                ? 'Trop de demandes. Merci de réessayer dans quelques minutes.'
                : Object.keys(form.fieldErrors).length
                  ? 'Vérifiez les champs indiqués. Le message doit comporter au moins 10 caractères.'
                  : 'Le message n’a pas pu être envoyé. Vérifiez votre connexion et réessayez.'}
            </p>
          )}
        </div>
        <small>Vos informations restent privées. Ne joignez aucune donnée sensible.</small>
      </form>
    </section>
  );
}
