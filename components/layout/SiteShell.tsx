import Link from "next/link";

type Locale = "sr" | "de" | "en";
type RouteKey =
  | "home" | "start" | "cases" | "method" | "products" | "dpl" | "blog"
  | "newsletter" | "guestbook" | "support" | "legal" | "health";

type ShellCopy = {
  nav: string[]; footerText: string; disclosure: string;
  platform: string; legal: string; support: string;
  privacy: string; terms: string; disclaimer: string; ai: string; impressum: string;
};

const navRouteKeys: RouteKey[] = ["start", "products", "blog", "cases", "support"];

const paths: Record<Locale, Record<RouteKey, string>> = {
  sr: { home:"", start:"pocni", cases:"case-studies/calije", method:"daninihub-metod", products:"proizvodi", dpl:"proizvodi/digitalna-prodaja-lokacije", blog:"blog", newsletter:"newsletter", guestbook:"knjiga-utisaka", support:"support", legal:"legal", health:"zdrav-stil-zivota" },
  de: { home:"", start:"start", cases:"case-studies/calije", method:"methode", products:"produkte", dpl:"produkte/digitaler-verkauf-von-standorten", blog:"blog", newsletter:"newsletter", guestbook:"gaestebuch", support:"support", legal:"legal", health:"gesund-leben-wasser" },
  en: { home:"", start:"start", cases:"case-studies/calije", method:"method", products:"products", dpl:"products/digital-location-sales", blog:"blog", newsletter:"newsletter", guestbook:"guestbook", support:"support", legal:"legal", health:"healthy-lifestyle-water" },
};

const legalSubPaths: Record<string,string> = {
  impressum:"impressum", privacy:"privacy", cookies:"cookies", terms:"terms",
  disclaimer:"disclaimer", "affiliate-disclosure":"affiliate-disclosure",
  "ai-transparentnost":"ai-transparentnost", "health-disclaimer":"health-disclaimer",
  "refund-policy":"refund-policy",
};

const slugToRouteKey: Record<string, RouteKey> = Object.fromEntries(
  Object.values(paths).flatMap(localePaths => Object.entries(localePaths).map(([key,value]) => [value,key as RouteKey]))
) as Record<string,RouteKey>;

const copy: Record<Locale,ShellCopy> = {
  sr: {
    nav:["Počni","Proizvodi","Blog","Primeri","Podrška"],
    footerText:"DaniniNet pomaže početnicima sa Balkana da razumeju affiliate marketing, AI alate, digitalne proizvode i SEO kroz praktične korake i realne primere.",
    disclosure:"Neki linkovi mogu biti affiliate linkovi. Ako preko njih kupiš proizvod ili uslugu, DaniniNet može dobiti proviziju bez dodatnog troška za tebe. AI koristimo kao alat, a važne odluke ostaju na čoveku.",
    platform:"DaniniNet", legal:"Pravno i poverenje", support:"Podrška",
    privacy:"Privatnost / GDPR", terms:"Uslovi korišćenja", disclaimer:"Odricanje odgovornosti", ai:"AI transparentnost", impressum:"Impressum",
  },
  de: {
    nav:["Start","Produkte","Blog","Beispiele","Support"],
    footerText:"DaniniNet erklärt Affiliate Marketing, KI-Tools, digitale Produkte und SEO in praktischen Schritten und anhand realer Beispiele.",
    disclosure:"Einige Links können Affiliate-Links sein. Bei einem Kauf kann DaniniNet eine Provision erhalten, ohne Mehrkosten für dich. KI ist ein Werkzeug; wichtige Entscheidungen bleiben beim Menschen.",
    platform:"System", legal:"Legal & Trust", support:"Support",
    privacy:"Privacy / DSGVO", terms:"Terms", disclaimer:"Disclaimer", ai:"KI-Transparenz", impressum:"Impressum",
  },
  en: {
    nav:["Start","Products","Blog","Examples","Support"],
    footerText:"DaniniNet explains affiliate marketing, AI tools, digital products and SEO through practical steps and real examples.",
    disclosure:"Some links may be affiliate links. DaniniNet may receive a commission at no extra cost to you. AI is used as a tool; important decisions remain human.",
    platform:"System", legal:"Legal & Trust", support:"Support",
    privacy:"Privacy / GDPR", terms:"Terms", disclaimer:"Disclaimer", ai:"AI transparency", impressum:"Imprint",
  },
};

export function normalizeLocale(locale:string): Locale { return locale==="de" || locale==="en" ? locale : "sr"; }
export function localizedPath(locale:Locale, routeKey:RouteKey){ const path=paths[locale][routeKey]; return path ? `/${locale}/${path}` : `/${locale}`; }

function switchLocalePath(currentLocale:Locale,targetLocale:Locale,pathname?:string){
  const clean=pathname?.replace(/^\//,"")||"";
  const parts=clean.split("/").filter(Boolean);
  const withoutLocale=["sr","de","en"].includes(parts[0]) ? parts.slice(1) : parts;
  const rest=withoutLocale.join("/");
  if(!rest) return `/${targetLocale}`;
  if (rest === "case-studies") return `/${targetLocale}/case-studies/calije`;
  if (rest.startsWith("case-studies/calije")) return `/${targetLocale}/case-studies/calije`;
  if (rest.startsWith("blog/")) return `/${targetLocale}/${rest}`;
  if (["usluge/mini-audit","services/mini-audit","usluge/opportunity-map","services/opportunity-map"].includes(rest)) return `/${targetLocale}/${targetLocale === "sr" ? "usluge" : "services"}/${rest.split("/").pop()}`;
  if(rest.startsWith("legal/")){
    const sub=rest.split("/").slice(1).join("/");
    if(legalSubPaths[sub]) return `/${targetLocale}/legal/${legalSubPaths[sub]}`;
  }
  return localizedPath(targetLocale,slugToRouteKey[rest]||"home");
}
function legalPath(lang:Locale,sub:string){return `/${lang}/legal/${sub}`;}

export function BrandMark({compact=false,locale="sr"}:{compact?:boolean;locale?:Locale}){
  return <span className="flex items-center gap-3">
    <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-xl border border-[#8db6d8]/40 bg-white/5 text-sm font-bold text-[#e7f3ff]">
      <span className="absolute left-2 top-3 h-px w-8 rotate-[-18deg] bg-[#b8944d]" />
      <span className="absolute bottom-3 left-2 h-px w-8 rotate-[18deg] bg-[#7db7e8]" />DN
    </span>
    {!compact && <span><span className="block text-2xl font-semibold tracking-tight">DaniniNet</span><span className="block text-[11px] uppercase tracking-[0.18em] text-[#b9d7f0]">{locale==="de"?"Digitales Geschäft · KI · Affiliate":locale==="en"?"Digital business · AI · Affiliate":"Digitalno poslovanje · AI · Affiliate"}</span></span>}
  </span>;
}

export function SiteShell({locale,currentPath,children}:{locale:string;currentPath?:string;children:React.ReactNode}){
  const lang=normalizeLocale(locale); const t=copy[lang];
  const hubLang=lang==="de"?"de":"sr";
  const platformLinks=[{label:"DANINI",href:`https://daninihub.com/${hubLang}/`},{label:"AutoDanini",href:`https://autodanini.de/${hubLang}/`},{label:"DANINI Business",href:`https://daninihub.com/${hubLang}/business/`},{label:lang==="de"?"DANINI Akademie":lang==="en"?"DANINI Academy":"DANINI Akademija",href:`https://daninihub.com/${hubLang}/akademija/`},{label:"Čalije",href:`https://daninihub.com/${hubLang}/akademija/#calije-praxis`}];
  return <main className="min-h-screen bg-[#f4efe5] text-[#15130f]">
    <nav aria-label="DANINI" className="bg-[#0b1c2f] text-[#f8fafc]"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-6 py-2 text-sm font-semibold">{platformLinks.map(({label,href})=><a key={href} href={href} className="py-2 text-[#f8fafc] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffcf40]">{label} ↗</a>)}</div></nav>
    <header className="bg-[#07142b] text-[#f7fbff]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-7">
        <Link href={localizedPath(lang,"home")} aria-label={lang==="de"?"DaniniNet Startseite":lang==="en"?"DaniniNet home":"DaniniNet početna"}><BrandMark locale={lang} /></Link>
        <nav className="flex flex-wrap items-center gap-5 text-sm text-slate-300" aria-label={lang==="de"?"Hauptnavigation":lang==="en"?"Main navigation":"Glavna navigacija"}>
          {t.nav.map((label,index)=><Link key={label} href={localizedPath(lang,navRouteKeys[index])}>{label}</Link>)}
          <span className="mx-1 h-4 w-px bg-white/15" />
          <Link href={switchLocalePath(lang,"sr",currentPath)} hrefLang="sr">SR</Link>
          <Link href={switchLocalePath(lang,"de",currentPath)} hrefLang="de">DE</Link>
          <Link href={switchLocalePath(lang,"en",currentPath)} hrefLang="en">EN</Link>
        </nav>
      </div>
    </header>
    {children}
    <footer className="bg-[#07142b] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.3fr_.7fr]">
        <div><BrandMark locale={lang}/><p className="mt-5 max-w-2xl leading-8">{t.footerText}</p><p className="mt-5 max-w-2xl border-l border-[#b8944d] pl-4 text-sm leading-7 text-slate-400">{t.disclosure}</p></div>
        <div className="grid gap-3 text-sm">
          <Link href={localizedPath(lang,"start")}>{t.nav[0]}</Link>
          <Link href={localizedPath(lang,"products")}>{t.nav[1]}</Link>
          <Link href={localizedPath(lang,"blog")}>{t.nav[2]}</Link>
          <Link href={localizedPath(lang,"cases")}>{t.nav[3]}</Link>
          <Link href={localizedPath(lang,"support")}>{t.support}</Link>
          <Link href={localizedPath(lang,"legal")}>{t.legal}</Link>
          <Link href={legalPath(lang,"impressum")}>{t.impressum}</Link>
          <Link href={legalPath(lang,"privacy")}>{t.privacy}</Link>
          <Link href={legalPath(lang,"terms")}>{t.terms}</Link>
          <Link href={legalPath(lang,"disclaimer")}>{t.disclaimer}</Link>
          <Link href={legalPath(lang,"ai-transparentnost")}>{t.ai}</Link>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-slate-400"><span>© DaniniNet</span><span>{lang==="de"?"Nützliche Inhalte → Vertrauen → Angebot → Ergebnis":lang==="en"?"Useful content → trust → offer → result":"Koristan sadržaj → poverenje → ponuda → rezultat"}</span></div></div>
    </footer>
  </main>;
}

export function SectionIntro({eyebrow,title,text}:{eyebrow:string;title:string;text:string}){
  return <section className="mx-auto max-w-7xl px-6 py-16"><p className="text-sm uppercase tracking-[0.24em] text-[#226bbf]">{eyebrow}</p><h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">{title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-[#706a5d]">{text}</p></section>;
}
