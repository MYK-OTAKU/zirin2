import { useState, type FormEvent } from 'react';
import {
  Grid3X3,
  Mail,
  MessageCircle,
  Send,
  UserRound,
} from 'lucide-react';
import { ZirinBrand } from '../components/ui/ZirinBrand';

interface SuggestionPreview {
  name: string;
  email: string;
  category: string;
  message: string;
}

export function ContactPage() {
  const [preview, setPreview] = useState<SuggestionPreview | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setPreview({
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      category: String(formData.get('category') ?? ''),
      message: String(formData.get('message') ?? '').trim(),
    });
  }

  return (
    <section className="relative flex min-h-full w-full flex-1 flex-col px-4 pt-3 pb-32 sm:px-8 sm:pt-5 sm:pb-28 lg:justify-start lg:px-12 lg:pb-24 lg:overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg-photo.jpg`}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[center_58%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20, 10, 4, 0.62) 0%, rgba(20, 10, 4, 0.22) 55%, rgba(20, 10, 4, 0.38) 100%)',
          }}
        />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <ZirinBrand />
        <ZirinBrand />
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col py-3 sm:py-4 lg:max-h-[calc(100dvh-7.5rem)] lg:justify-center">
        <h1 className="text-center text-2xl font-bold text-zirin-ivory [text-shadow:0_3px_18px_rgba(20,10,4,0.9)] sm:text-3xl lg:text-4xl">
          Contact <span className="text-zirin-gold-light">/</span> Suggestions
        </h1>
        <p className="mt-1 text-center font-[family-name:var(--font-display)] text-base italic text-zirin-sand sm:text-lg">
          Votre avis compte pour nous !
        </p>
        <div className="mx-auto mt-3 w-full max-w-xl">
          <form
            onSubmit={handleSubmit}
            className="w-full overflow-hidden rounded-2xl border border-white/45 bg-zirin-ivory/95 shadow-[0_14px_38px_rgba(20,10,4,0.25)] backdrop-blur-sm"
          >
            <div className="flex min-h-12 items-center justify-center gap-2.5 bg-zirin-brown-deep px-4 py-2.5 text-zirin-ivory">
              <Send className="h-5 w-5" aria-hidden="true" />
              <h2 className="m-0 text-xl font-bold text-zirin-ivory">Écrivez-nous</h2>
            </div>

            <div className="p-3.5 sm:p-4">
              <div className="grid gap-2.5">
                <label className="relative">
                  <span className="sr-only">Votre nom</span>
                  <UserRound
                    className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-zirin-brown"
                    aria-hidden="true"
                  />
                  <input
                    name="name"
                    required
                    maxLength={80}
                    placeholder="Votre nom *"
                    onChange={() => setPreview(null)}
                    className="h-11 w-full rounded-full border border-zirin-brown/15 bg-white px-12 text-sm text-zirin-ink placeholder:text-zirin-ink-muted/75 outline-none transition focus:border-zirin-primary focus:ring-3 focus:ring-zirin-primary/15"
                  />
                </label>

                <label className="relative">
                  <span className="sr-only">Votre email</span>
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-zirin-brown"
                    aria-hidden="true"
                  />
                  <input
                    name="email"
                    type="email"
                    maxLength={120}
                    placeholder="Votre email (optionnel)"
                    onChange={() => setPreview(null)}
                    className="h-11 w-full rounded-full border border-zirin-brown/15 bg-white px-12 text-sm text-zirin-ink placeholder:text-zirin-ink-muted/75 outline-none transition focus:border-zirin-primary focus:ring-3 focus:ring-zirin-primary/15"
                  />
                </label>

                <label className="relative">
                  <span className="sr-only">Catégorie</span>
                  <Grid3X3
                    className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-zirin-brown"
                    aria-hidden="true"
                  />
                  <select
                    name="category"
                    required
                    defaultValue=""
                    onChange={() => setPreview(null)}
                    className="h-11 w-full appearance-none rounded-full border border-zirin-brown/15 bg-white px-12 pr-11 text-sm text-zirin-ink outline-none transition focus:border-zirin-primary focus:ring-3 focus:ring-zirin-primary/15"
                  >
                    <option value="" disabled>
                      Choisir une catégorie *
                    </option>
                    <option value="Conte">Proposer un conte</option>
                    <option value="Devinette">Proposer une devinette</option>
                    <option value="Suggestion">Suggestion générale</option>
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-5 h-2.5 w-2.5 -translate-y-[60%] rotate-45 border-r-2 border-b-2 border-zirin-brown"
                  />
                </label>

                <label className="relative">
                  <span className="sr-only">Votre message</span>
                  <MessageCircle
                    className="pointer-events-none absolute top-5 left-4 h-5 w-5 text-zirin-brown"
                    aria-hidden="true"
                  />
                  <textarea
                    name="message"
                    required
                    maxLength={2000}
                    rows={3}
                    placeholder="Votre message *"
                    onChange={() => setPreview(null)}
                    className="min-h-20 w-full resize-y rounded-[1.1rem] border border-zirin-brown/15 bg-white px-12 py-2.5 text-sm text-zirin-ink placeholder:text-zirin-ink-muted/75 outline-none transition focus:border-zirin-primary focus:ring-3 focus:ring-zirin-primary/15"
                  />
                </label>
              </div>

              {preview && (
                <div
                  role="status"
                  className="mt-4 rounded-[1rem] border border-zirin-brown/10 bg-zirin-sand/55 px-4 py-3 text-sm text-zirin-ink"
                >
                  <p className="font-bold text-zirin-brown-deep">Aperçu du message</p>
                  <p className="mt-1">
                    <span className="font-semibold">{preview.name}</span>
                    {preview.email ? ` · ${preview.email}` : ''}
                  </p>
                  <p className="mt-1 font-semibold">{preview.category}</p>
                  <p className="mt-1 whitespace-pre-wrap break-words">{preview.message}</p>
                </div>
              )}

              <button
                type="submit"
                className="mt-3 flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-zirin-primary px-6 text-sm font-bold text-white shadow-[var(--shadow-cta)] transition hover:bg-zirin-primary-hover active:scale-[0.99] sm:mx-auto sm:w-[68%]"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
                Préparer l’aperçu
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
