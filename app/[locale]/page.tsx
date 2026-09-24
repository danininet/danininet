import Image from "next/image";
import Link from "next/link";
import { SiteShell, localizedPath, normalizeLocale } from "@/components/layout/SiteShell";

type Locale = "sr" | "de" | "en";

const copy = {
  sr: {
    eyebrow: "DaniniNet · praktičan vodič za online zaradu",
    title: "Kako da počneš da zarađuješ online — bez komplikovanih izraza i praznih obećanja.",
    lead: "DaniniNet je napravljen za ljude sa Balkana koji žele da razumeju affiliate marketing, AI alate, digitalne proizvode i SEO kroz konkretne korake. Pokazujemo šta da uradiš prvo, šta možeš da preskočiš i gde postoji realna mogućnost zarade.",
    primary: "Počni od nule",
    secondary: "Pogledaj proizvode",
    trust: "Ne obećavamo brzu zaradu. Cilj je da napraviš sistem koji može da dovede posetioca, izgradi poverenje i pretvori interesovanje u klik, upit ili kupovinu.",
    startTitle: "Tri načina da kreneš",
    startCards: [
      ["Početnik sam", "Kreni od osnova: šta je affiliate marketing, kako biraš nišu i kako izgleda prvi jednostavan sistem.", "Počni ovde"],
      ["Želim AI da mi pomogne", "Koristi AI za istraživanje, sadržaj, SEO, ideje, analizu ponude i ubrzavanje svakodnevnog rada.", "AI i alati"],
      ["Već imam sajt ili publiku", "Sredi ponudu, sadržaj i linkove tako da posetilac zna šta dobija i šta je sledeći korak.", "Optimizuj sistem"],
    ],
    moneyTitle: "Odakle stvarno može da dođe prihod",
    moneyItems: [
      ["Affiliate preporuke", "Preporuči koristan proizvod ili alat i zaradi proviziju kada kupovina dođe preko tvog linka."],
      ["Digitalni proizvodi", "Vodiči, šabloni, mini-kursevi i praktični materijali koje možeš prodavati više puta."],
      ["Usluge uz AI", "Ponudi malim firmama i pojedincima konkretnu pomoć: sadržaj, istraživanje, automatizaciju ili digitalnu podršku."],
      ["Sadržaj koji dovodi kupce", "SEO članci, YouTube i društvene mreže treba da vode ka jasnoj ponudi, ne samo ka pregledima."],
    ],
    productTitle: "Prvi proizvod koji možeš odmah da pogledaš",
    productText: "Digitalna prodaja lokacije je praktičan primer kako se jedna ideja pretvara u ponudu, dokaz i prodajni proces. Koristimo ga kao realan primer, a ne kao teoriju.",
    productCta: "Otvori proizvod",
    systemTitle: "Kako izgleda sistem koji ćemo graditi",
    system: [
      ["1", "Privuci prave ljude", "SEO, YouTube, društvene mreže i korisni članci."],
      ["2", "Objasni problem jednostavno", "Bez mešanja srpskog, engleskog i nemačkog na istoj stranici."],
      ["3", "Ponudi konkretno rešenje", "Proizvod, alat, affiliate preporuka ili usluga."],
      ["4", "Vodi ka akciji", "Klik, prijava, upit ili kupovina — jedna jasna sledeća radnja."],
      ["5", "Meri rezultat", "Gledamo šta donosi klikove, upite i prihod, pa popravljamo samo ono što treba."],
    ],
    closingTitle: "Ne treba ti još informacija. Treba ti prvi sistem koji radi.",
    closingText: "Počni od svog nivoa. DaniniNet treba da ti pokaže sledeći praktičan korak, a ne da te zatrpa terminima.",
    closingCta: "Kreni sada",
  },
  de: {
    eyebrow: "DaniniNet · praktische Online-Einkommen-Hilfe",
    title: "Online starten und verdienen — ohne unnötigen Jargon.",
    lead: "DaniniNet erklärt Affiliate Marketing, KI-Tools, digitale Produkte und SEO in klaren Schritten. Der Schwerpunkt liegt auf praktischer Umsetzung statt auf leeren Versprechen.",
    primary: "Von null starten", secondary: "Produkte ansehen",
    trust: "Keine Versprechen auf schnelles Geld. Das Ziel ist ein System, das Besucher gewinnt, Vertrauen aufbaut und Interesse in Klicks, Anfragen oder Käufe verwandelt.",
    startTitle: "Drei Wege zum Einstieg",
    startCards: [["Ich bin Anfänger","Grundlagen, Nische und erster einfacher Ablauf.","Hier starten"],["Ich will KI nutzen","Recherche, Inhalte, SEO und tägliche Arbeit schneller erledigen.","KI & Tools"],["Ich habe schon Reichweite","Angebot, Inhalte und Links auf Conversion ausrichten.","System optimieren"]],
    moneyTitle: "Wo Einnahmen entstehen können",
    moneyItems: [["Affiliate-Empfehlungen","Nützliche Produkte oder Tools empfehlen und Provision verdienen."],["Digitale Produkte","Guides, Vorlagen und praktische Materialien mehrfach verkaufen."],["Services mit KI","Konkrete digitale Hilfe für kleine Unternehmen und Einzelpersonen."],["Content mit Ziel","SEO, YouTube und Social Media führen zu einer klaren Aktion."]],
    productTitle: "Ein konkretes Produktbeispiel",
    productText: "Digitaler Verkauf von Standorten zeigt, wie eine Idee zu Angebot, Beweis und Verkaufsprozess wird.",
    productCta: "Produkt öffnen",
    systemTitle: "Das System",
    system: [["1","Die richtigen Menschen erreichen","SEO, YouTube, Social Media und hilfreiche Inhalte."],["2","Problem klar erklären","Klare Sprache ohne unnötige Fachbegriffe."],["3","Konkrete Lösung anbieten","Produkt, Tool, Empfehlung oder Service."],["4","Zur Aktion führen","Klick, Anmeldung, Anfrage oder Kauf."],["5","Ergebnis messen","Nur optimieren, was messbar wirkt."]],
    closingTitle: "Du brauchst nicht mehr Informationen. Du brauchst ein erstes funktionierendes System.",
    closingText: "Starte auf deinem Niveau und gehe den nächsten konkreten Schritt.",
    closingCta: "Jetzt starten",
  },
  en: {
    eyebrow: "DaniniNet · practical online income guide",
    title: "Start earning online without unnecessary jargon.",
    lead: "DaniniNet explains affiliate marketing, AI tools, digital products and SEO in practical steps, focused on execution rather than hype.",
    primary: "Start from zero", secondary: "See products",
    trust: "No quick-money promises. The goal is a system that attracts visitors, builds trust and turns interest into clicks, inquiries or purchases.",
    startTitle: "Three ways to start",
    startCards: [["I am a beginner","Learn the basics, choose a niche and build a simple first system.","Start here"],["I want to use AI","Use AI for research, content, SEO and everyday work.","AI & tools"],["I already have traffic","Improve your offer, content and links so they lead to action.","Optimize"]],
    moneyTitle: "Where revenue can come from",
    moneyItems: [["Affiliate recommendations","Recommend useful products or tools and earn commission."],["Digital products","Sell guides, templates and practical materials repeatedly."],["AI-assisted services","Offer concrete digital help to small businesses or individuals."],["Content with a goal","SEO, YouTube and social content should lead to a clear offer."]],
    productTitle: "A concrete product example",
    productText: "Digital Location Sales shows how an idea becomes an offer, proof and a sales process.",
    productCta: "Open product",
    systemTitle: "The system we build",
    system: [["1","Reach the right people","SEO, YouTube, social media and useful content."],["2","Explain the problem clearly","Simple language without needless jargon."],["3","Offer a concrete solution","Product, tool, recommendation or service."],["4","Lead to action","Click, signup, inquiry or purchase."],["5","Measure results","Improve what produces measurable signals."]],
    closingTitle: "You do not need more information. You need a first system that works.",
    closingText: "Start from your current level and take the next practical step.",
    closingCta: "Start now",
  },
} as const;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: Locale = normalizeLocale(locale);
  const t = copy[lang];

  const start = localizedPath(lang, "start");
  const products = localizedPath(lang, "products");
  const product = localizedPath(lang, "dpl");

  return (
    <SiteShell locale={lang} currentPath={`/${lang}`}>
      <section className="bg-[#07142b] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[.22em] text-[#d9b86c]">{t.eyebrow}</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">{t.title}</h1>
            <p className="mt-7 max-w-3xl text-xl leading-9 text-slate-300">{t.lead}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={start} className="rounded-full bg-white px-7 py-4 font-semibold text-[#07142b]">{t.primary}</Link>
              <Link href={products} className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white">{t.secondary}</Link>
            </div>
            <p className="mt-8 max-w-3xl border-l border-[#d9b86c] pl-5 text-sm leading-7 text-slate-400">{t.trust}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl">
            <Image
              src="/images/products/digitalna-prodaja-lokacije-cover.svg"
              alt="DaniniNet digitalni proizvod"
              width={900}
              height={1100}
              className="h-auto w-full rounded-[1.4rem] bg-white"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm uppercase tracking-[.2em] text-[#8b6a2e]">{t.startTitle}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {t.startCards.map(([title, text, cta], index) => (
            <Link key={title} href={index === 0 ? start : index === 1 ? localizedPath(lang, "blog") : products} className="rounded-3xl border border-black/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-4 leading-7 text-[#625d52]">{text}</p>
              <span className="mt-6 inline-block font-semibold text-[#226bbf]">{cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#efe6d6]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-4xl font-semibold">{t.moneyTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {t.moneyItems.map(([title, text]) => (
              <div key={title} className="rounded-3xl bg-white/70 p-7">
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-[#625d52]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <Image src="/images/products/digitalna-prodaja-lokacije-cover.svg" alt="" width={700} height={900} className="h-auto w-full max-w-md rounded-3xl border border-black/10 bg-white" />
        <div>
          <p className="text-sm uppercase tracking-[.2em] text-[#226bbf]">PRIMER IZ PRAKSE</p>
          <h2 className="mt-4 text-4xl font-semibold">{t.productTitle}</h2>
          <p className="mt-5 text-lg leading-8 text-[#625d52]">{t.productText}</p>
          <Link href={product} className="mt-7 inline-flex rounded-full bg-[#07142b] px-7 py-4 font-semibold text-white">{t.productCta} →</Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-4xl font-semibold">{t.systemTitle}</h2>
          <div className="mt-9 divide-y divide-black/10 border-y border-black/10">
            {t.system.map(([n, title, text]) => (
              <div key={n} className="grid gap-3 py-6 md:grid-cols-[70px_260px_1fr]">
                <span className="font-semibold text-[#8b6a2e]">{n}</span>
                <strong>{title}</strong>
                <p className="max-w-3xl text-[#625d52]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="max-w-5xl text-5xl font-semibold leading-tight">{t.closingTitle}</h2>
        <p className="mt-6 max-w-3xl text-xl leading-9 text-[#625d52]">{t.closingText}</p>
        <Link href={start} className="mt-9 inline-flex rounded-full bg-[#07142b] px-8 py-4 font-semibold text-white">{t.closingCta} →</Link>
      </section>
    </SiteShell>
  );
}
