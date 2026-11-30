import { MapPin, Clock, MessageCircle, Flame, Bike, Store } from "lucide-react";

// À remplacer par le vrai numéro (format international, sans + ni espaces).
const WHATSAPP = "2250700000000";
const wa = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const menu = [
  {
    cat: "Chawarma",
    items: [
      { name: "Chawarma poulet", note: "Poulet mariné, ail, cornichons, pain chaud", price: "2 500" },
      { name: "Chawarma boeuf", note: "Boeuf à la broche, oignons, sauce tahini", price: "3 000" },
      { name: "Chawarma mixte", note: "Poulet et boeuf, double sauce", price: "3 500" },
    ],
  },
  {
    cat: "Assiettes et menus",
    items: [
      { name: "Assiette chawarma", note: "Viande, frites, salade, sauce ail", price: "4 500" },
      { name: "Menu duo", note: "2 chawarmas, 2 boissons, 1 frites", price: "7 500" },
    ],
  },
  {
    cat: "Boissons",
    items: [
      { name: "Jus frais", note: "Bissap, gingembre ou ananas", price: "1 000" },
      { name: "Soda", note: "33 cl, bien frais", price: "500" },
    ],
  },
];

const steps = [
  { n: "01", t: "Tu écris sur WhatsApp", d: "Dis ce que tu veux et ton quartier. C'est tout." },
  { n: "02", t: "On confirme et on prépare", d: "Le pain est chauffé à la commande, pas avant." },
  { n: "03", t: "Tu récupères ou on livre", d: "Retrait sur place à Angré, ou livraison dans les environs." },
];

function Spit() {
  return (
    <svg
      viewBox="0 0 240 420"
      role="img"
      aria-label="Broche de viande de chawarma en train de dorer"
      className="h-full w-full"
    >
      <rect x="117" y="10" width="6" height="400" rx="3" fill="#6b5a4c" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 40 + i * 38;
        const w = 70 + Math.sin(i * 0.7) * 22 + i * 4;
        const c = ["#8a2f14", "#b3401b", "#c8401e", "#9c3517"][i % 4];
        return (
          <rect key={i} x={120 - w / 2} y={y} width={w} height={34} rx={17} fill={c} />
        );
      })}
      <circle cx="120" cy="22" r="9" fill="#e9a21b" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
        >
          <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
            Mr. Chawarma
          </a>
          <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
            <li><a className="hover:text-ember" href="#menu">Menu</a></li>
            <li><a className="hover:text-ember" href="#commander">Commander</a></li>
            <li><a className="hover:text-ember" href="#venir">Nous trouver</a></li>
          </ul>
          <a
            href={wa("Bonjour Mr. Chawarma, je voudrais commander.")}
            className="btn inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-5 text-sm font-semibold text-cream hover:bg-ember-dark"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Commander
          </a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="bg-ink text-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.25fr_0.75fr] md:py-24">
            <div>
              <p className="rise mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-saffron">
                <MapPin size={16} aria-hidden="true" /> Angré, Abidjan
              </p>
              <h1 className="rise rise-2 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
                Le chawarma qui se fait attendre.
                <span className="block text-saffron">Et qui vaut le coup.</span>
              </h1>
              <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
                Viande marinée la veille, rôtie à la broche, tranchée devant toi.
                Pain chaud, sauce maison. Pas de raccourci.
              </p>
              <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
                <a
                  href={wa("Bonjour Mr. Chawarma, je voudrais commander.")}
                  className="btn inline-flex min-h-12 items-center gap-2 rounded-full bg-saffron px-7 font-bold text-ink hover:bg-cream"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Commander sur WhatsApp
                </a>
                <a
                  href="#menu"
                  className="btn inline-flex min-h-12 items-center rounded-full border-2 border-cream/40 px-7 font-semibold hover:border-cream"
                >
                  Voir le menu
                </a>
              </div>
            </div>
            <div className="mx-auto h-72 w-44 md:h-[26rem] md:w-56" aria-hidden="false">
              <Spit />
            </div>
          </div>
        </section>

        {/* MENU */}
        <section id="menu" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                Le menu
              </h2>
              <p className="mt-4 max-w-sm text-muted">
                Peu de choses, bien faites. Prix en FCFA.
              </p>
              <p className="mt-2 text-sm text-muted">
                Prix donnés à titre d'exemple pour la démo.
              </p>
            </div>
            <div className="space-y-10">
              {menu.map((g) => (
                <div key={g.cat}>
                  <h3 className="mb-3 border-b-2 border-ink pb-2 font-display text-xl font-bold">
                    {g.cat}
                  </h3>
                  <ul>
                    {g.items.map((it) => (
                      <li
                        key={it.name}
                        className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3"
                      >
                        <div>
                          <p className="font-semibold">{it.name}</p>
                          <p className="text-sm text-muted">{it.note}</p>
                        </div>
                        <p className="whitespace-nowrap font-display text-lg font-bold text-ember">
                          {it.price}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* POURQUOI */}
        <section className="bg-cream-deep">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-3">
            <p className="font-display text-3xl font-extrabold leading-tight md:col-span-1">
              Trois choses qu'on ne négocie pas.
            </p>
            <ul className="space-y-5 md:col-span-2">
              <li className="flex gap-4">
                <Flame className="mt-1 shrink-0 text-ember" aria-hidden="true" />
                <p><strong>La broche, pas la plaque.</strong> La viande tourne des heures. C'est ce qui donne le goût.</p>
              </li>
              <li className="flex gap-4">
                <Store className="mt-1 shrink-0 text-ember" aria-hidden="true" />
                <p><strong>Une sauce maison.</strong> Ail, citron, tahini. La recette reste chez nous.</p>
              </li>
              <li className="flex gap-4">
                <Bike className="mt-1 shrink-0 text-ember" aria-hidden="true" />
                <p><strong>Chaud à l'arrivée.</strong> On livre dans les environs d'Angré, emballé pour tenir.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* COMMANDER */}
        <section id="commander" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Commander en trois temps
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="border-t-4 border-ember pt-4">
                <p className="font-display text-4xl font-extrabold text-ember">{s.n}</p>
                <h3 className="mt-2 text-xl font-bold">{s.t}</h3>
                <p className="mt-1 text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* VENIR */}
        <section id="venir" className="bg-ink text-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-extrabold tracking-tight">
                Nous trouver
              </h2>
              <ul className="mt-6 space-y-4">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-saffron" aria-hidden="true" />
                  <span>Angré, Cocody, Abidjan<br /><span className="text-sm text-cream/60">Adresse précise à confirmer</span></span>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 shrink-0 text-saffron" aria-hidden="true" />
                  <span>Tous les jours, 11h à 23h<br /><span className="text-sm text-cream/60">Horaires donnés à titre d'exemple</span></span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col justify-center rounded-2xl bg-ink-soft p-8">
              <p className="font-display text-2xl font-bold">Une faim de chawarma ?</p>
              <p className="mt-2 text-cream/75">Écris-nous, on s'occupe du reste.</p>
              <a
                href={wa("Bonjour Mr. Chawarma, je voudrais commander.")}
                className="btn mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-saffron px-7 font-bold text-ink hover:bg-cream"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-8 text-center text-sm text-cream/60">
        <div className="mx-auto max-w-6xl border-t border-cream/10 px-5 pt-6">
          <p>© Mr. Chawarma Angré. Site de démonstration.</p>
          <p className="mt-1">
            Built with Claude Web Builder by{" "}
            <a className="underline hover:text-cream" href="https://tododeia.com">Tododeia</a>
          </p>
        </div>
      </footer>
    </>
  );
}
