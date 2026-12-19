"use client";

import Image from "next/image";
import { CSSProperties, useLayoutEffect, useRef } from "react";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import BookOpenText from "lucide-react/icons/book-open-text";
import Languages from "lucide-react/icons/languages";
import RadioTower from "lucide-react/icons/radio-tower";
import Route from "lucide-react/icons/route";
import ShieldCheck from "lucide-react/icons/shield-check";
import Sparkles from "lucide-react/icons/sparkles";
import { LanguageSwitcher, Locale, localeHref, translateText } from "../i18n";
import { CaseDeepDive } from "./CaseDeepDive";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { CaseStyleGuide, type CaseStyleGuideData } from "./CaseStyleGuide";
import { initCaseMotion } from "./caseScrollStory";

import { CaseNavMotion } from "./CaseNavMotion";
const styleGuide: CaseStyleGuideData = {
  project: "Ayn Al-Hikmah",
  logo: "/projects/ayn-2026/logo.webp",
  logoAlt: "Ayn Al-Hikmah logo",
  displayFont: "Tajawal",
  displayUse: "Headlines / richting",
  interfaceFont: "Lora",
  interfaceUse: "Body / lezen / rust",
  variant: "ayn",
  colors: [
    { name: "Bordeaux", value: "#401818", ink: "#FFF3E9" },
    { name: "Mango", value: "#FED496", ink: "#401818" },
    { name: "Cream", value: "#FFEED5", ink: "#401818" },
    { name: "Warm beige", value: "#FFF3E9", ink: "#401818" },
  ],
};

const cards = [
  {
    number: "01",
    eyebrow: "De observatie",
    title: "Thuis verder leren na Medina",
    body: "Het concept vertrekt vanuit een vraag: hoe vind je thuis boeken en begeleiding die aansluiten op wat je tijdens je verblijf leerde?",
    note: "De boekkeuze is het eerste moment waarop het ontwerp kan helpen.",
    image: "/projects/ayn-2026/laptop-home.webp",
    imageAlt: "Ayn Al-Hikmah landingspagina in een laptopmockup",
    tone: "ayn-beige",
  },
  {
    number: "02",
    eyebrow: "De marktkans",
    title: "Een boek kiezen op onderwerp en niveau",
    body: "Ik bracht de boekhandel en leeromgeving bij elkaar. Een titel krijgt context over onderwerp en niveau, zodat iemand kan beoordelen waar die in een leerpad past.",
    note: "Die context hoort bij de keuze voor een titel.",
    image: "/projects/ayn-2026/phones.webp",
    imageAlt: "Ayn Al-Hikmah concept op twee smartphones",
    tone: "ayn-mango",
  },
  {
    number: "03",
    eyebrow: "De oplossingsrichting",
    title: "Een volgende stap na aankoop",
    body: "Het ontwerp verbindt boeken en auteurs met een introductie, taalondersteuning en live sessies. Een leerpad laat zien waar iemand kan beginnen en welke hulp daarbij beschikbaar kan zijn.",
    note: "Het leerpad maakt die ondersteuning onderdeel van het concept.",
    image: "/projects/ayn-2026/tablets.webp",
    imageAlt: "Ayn Al-Hikmah leerpaden op twee tablets",
    tone: "ayn-cream",
  },
  {
    number: "04",
    eyebrow: "Productlogica",
    title: "Herkomst en niveau op de boekdetailpagina",
    body: "De catalogus biedt ingangen via auteur, taal, niveau en onderwerp. Op de detailpagina staat bij de prijs voor wie het boek geschikt is en welke titel of ondersteuning erop kan volgen.",
    note: "Zo kan de lezer die informatie vóór aankoop beoordelen.",
    image: "/projects/ayn-2026/detail-desktop.webp",
    imageAlt: "Uitgebreide boekdetailpagina van Ayn Al-Hikmah",
    tone: "ayn-tan",
  },
  {
    number: "05",
    eyebrow: "Het visuele systeem",
    title: "Typografie voor kiezen en lezen",
    body: "Ik gebruikte Tajawal voor koppen en Lora voor langere uitleg. Crème en beige vormen de basis; mango markeert hulp en acties.",
    note: "Op de boekdetailpagina staan bediening en leesinhoud naast elkaar.",
    image: "",
    imageAlt: "Ayn Al-Hikmah style guide",
    tone: "ayn-bordeaux",
    styleGuide: true,
  },
  {
    number: "06",
    eyebrow: "Wat nog bewezen moet worden",
    title: "De boekkeuze en het vervolg toetsen",
    body: "Ik wil toetsen of lezers een titel op hun niveau kunnen kiezen, begrijpen waarom die wordt aanbevolen en weten waar ze daarna ondersteuning vinden.",
    note: "Terugkeer na aankoop vraagt om een aparte meting.",
    image: "/projects/ayn-2026/hero-laptops.webp",
    imageAlt: "Ayn Al-Hikmah eindconcept op twee laptops",
    tone: "ayn-mango",
  },
] as const;

const proofFrames = [
  { label: "Belofte / landing", src: "/projects/ayn-2026/landing-desktop.webp" },
  { label: "Ontdekken / boekwinkel", src: "/projects/ayn-2026/shop-desktop.webp" },
  { label: "Begrijpen / boekdetail", src: "/projects/ayn-2026/detail-desktop.webp" },
] as const;

export function AynAlHikmahExperience({ locale = "nl" }: { locale?: Locale }) {
  const root = useRef<HTMLElement>(null);
  const tx = (value: string) => translateText(locale, value);
  const localizedStyleGuide = {
    ...styleGuide,
    displayUse: tx(styleGuide.displayUse),
    interfaceUse: tx(styleGuide.interfaceUse),
  };

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    return initCaseMotion(element);
  }, []);

  return (
    <main ref={root} className="tc-page tc-page-ayn" data-motion-project="ayn-al-hikmah" data-case-motion="pending">
      <a className="skip-link" href="#case-context">{tx("Ga naar de case")}</a>
      <CaseNavMotion />
      <nav className="tc-nav" aria-label={tx("Case navigatie")}>
        {/* Hetzelfde merk als in de header van de homepage, op dezelfde plek.
            Hier stond in het midden alleen de tekst "Abdelrahman / Product &
            UX/UI designer", en die was onder 720px helemaal verborgen - op een
            telefoon stond er op een casepagina dus niets dat zei dat dit
            dezelfde site was. */}
        <a className="site-mark tc-nav-mark" href={localeHref("/", locale)} aria-label="Naar de homepage">
          <Image
            className="site-mark-logo"
            src="/merk.svg"
            alt=""
            width={1737}
            height={1472}
            unoptimized
            priority
            draggable={false}
          />
          <span className="site-mark-copy">Abdelrahman</span>
        </a>
        <a href={localeHref("/#werk", locale)} aria-label={tx("Alle cases")}><ArrowLeft aria-hidden="true" /> <span className="tc-nav-terug-tekst">{tx("Alle cases")}</span></a>
        <div className="tc-nav-actions"><span>08 / 08</span><LanguageSwitcher locale={locale} path="/cases/ayn-al-hikmah" /></div>
        <CaseSectionIndex locale={locale} />
      </nav>

      <header className="tc-hero" id="case-overview">
        <div className="tc-hero-copy">
          <p className="tc-hero-kicker">{tx("Zelf geïnitieerd concept")}</p>
          <h1>
            <span className="tc-title-line"><span>Ayn Al-Hikmah</span></span>
            <span className="tc-title-line tc-title-small"><span>{tx("Kennis meenemen.")}</span></span>
            <span className="tc-title-line tc-title-small"><span>{tx("Ook na Medina.")}</span></span>
          </h1>
          <p className="tc-hero-summary">{tx("Een boekhandel en leeromgeving die authentieke boeken, betrouwbare geleerden en persoonlijke studiestructuur samenbrengt voor kenniszoekers die thuis het ritme van Medina willen vasthouden.")}</p>
          <dl className="tc-hero-meta">
            <div><dt>{tx("Vertrekpunt")}</dt><dd>{tx("Een gat tussen toegang en begeleiding")}</dd></div>
            <div><dt>{tx("Mijn rol")}</dt><dd>{tx("Concept · Strategie · UX/UI")}</dd></div>
            <div><dt>{tx("Status")}</dt><dd>{tx("Toetsbaar platformconcept")}</dd></div>
          </dl>
        </div>
        <figure className="tc-hero-media">
          <Image src="/projects/ayn-2026/hero-laptops.webp" alt={tx("Ayn Al-Hikmah webshop en boekdetail op twee laptops")} fill priority sizes="(max-width: 760px) 100vw, 58vw" />
          <figcaption>Commerce + learning / responsive concept</figcaption>
        </figure>
      </header>

      <section className="tc-snapshot" id="case-context" aria-labelledby="ayn-snapshot-title">
        <header>
          <p>{locale === "en" ? "What has to keep working after Medina" : "Wat na Medina overeind moet blijven"}</p>
          <h2 id="ayn-snapshot-title">{locale === "en" ? "Access. Guidance. Return." : "Toegang. Begeleiding. Terugkeer."}</h2>
        </header>
        <div className="tc-snapshot-grid">
          <article><span>{tx("Probleem")}</span><p>{tx(cards[0].note)}</p></article>
          <article><span>{tx("Oplossing")}</span><p>{tx(cards[2].note)}</p></article>
          <article><span>{tx("Status / volgende stap")}</span><p>{tx(cards[5].note)}</p></article>
        </div>
      </section>

      <section className="tc-deck" id="case-process" aria-label={locale === "en" ? "Ayn Al-Hikmah learning-commerce concept in three choices" : "Ayn Al-Hikmah leercommerceconcept in drie keuzes"}>
        {cards.slice(0, 3).map((card, index) => (
          <article className={`tc-card-shell tc-tone-${card.tone}`} id={`chapter-${card.number}`} key={card.number} style={{ "--tc-index": index + 1 } as CSSProperties}>
            <div className="tc-card">
              <span className="tc-card-dim" aria-hidden="true" />
              <div className="tc-card-copy">
                <div className="tc-card-index"><span>{card.number}</span><span>03</span></div>
                <p className="tc-mask tc-card-eyebrow"><span>{tx(card.eyebrow)}</span></p>
                <h2 className="tc-mask"><span>{tx(card.title)}</span></h2>
                <p className="tc-mask tc-card-body"><span>{tx(card.body)}</span></p>
                <p className="tc-mask tc-card-note"><span>{tx(card.note)}</span></p>
                {index === 2 && <div className="tc-feature-row"><span><BookOpenText aria-hidden="true" /> {tx("Gecureerde boeken")}</span><span><Languages aria-hidden="true" /> {tx("Taalondersteuning")}</span><span><RadioTower aria-hidden="true" /> {tx("Live context")}</span></div>}
                {index === 3 && <div className="tc-feature-row"><span><ShieldCheck aria-hidden="true" /> {tx("Herkomst")}</span><span><Route aria-hidden="true" /> {tx("Niveau & volgorde")}</span><span><Sparkles aria-hidden="true" /> {tx("Passende hulp")}</span></div>}
                {index === 4 && <p className="tc-system-caption">{tx("Tajawal brengt richting. Lora geeft uitleg en langere leestekst rust.")}</p>}
                {index === 5 && <ul className="tc-validation-list"><li>{tx("Kiezen studenten aantoonbaar passender materiaal?")}</li><li>{tx("Begrijpen zij waarom een titel wordt aanbevolen?")}</li><li>{tx("Helpt de begeleiding hen het studieritme vol te houden?")}</li></ul>}
              </div>
              <figure className={`tc-card-media${"styleGuide" in card ? " tc-style-card-media" : ""}`}>
                {"styleGuide" in card ? <CaseStyleGuide data={localizedStyleGuide} /> : <Image src={card.image} alt={tx(card.imageAlt)} fill sizes="(max-width: 760px) 92vw, 54vw" />}
              </figure>
            </div>
          </article>
        ))}
      </section>

      <CaseDeepDive items={cards.slice(3).map((card) => ({ ...card, eyebrow: tx(card.eyebrow), title: tx(card.title), body: tx(card.body), note: tx(card.note) }))} locale={locale} />

      <section className="tc-proof" id="case-evidence" aria-labelledby="ayn-proof-title">
        <header className="tc-proof-heading">
          <p>{tx("Drie kernflows / volledig uitgewerkt")}</p>
          <h2 id="ayn-proof-title">{tx("Van belofte.")}<br />{tx("Naar boekkeuze.")}<br /><em>{tx("Naar begrip.")}</em></h2>
          <p>{tx("De landing, boekwinkel en detailpagina vertellen samen één verhaal: eerst herkennen wat ontbreekt, daarna gericht ontdekken en uiteindelijk met voldoende context een keuze maken.")}</p>
        </header>
        <div className="tc-proof-grid">
          {proofFrames.map((frame, index) => (
            <figure className="tc-proof-frame" key={frame.label}>
              <div className="tc-proof-media"><Image src={frame.src} alt={locale === "en" ? `Responsive Ayn Al-Hikmah interface ${index + 1}` : `${frame.label} van Ayn Al-Hikmah`} fill sizes="(max-width: 760px) 86vw, 29vw" /></div>
              <figcaption>{tx(frame.label)}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="tc-contribution" id="case-outcome">
        <p>{locale === "en" ? "My role / concept to validate" : "Mijn rol / concept om te toetsen"}</p>
        <div><h2>{tx("Van boekkeuze naar ondersteuning bij het leren")}</h2><p>{tx("Ik werkte de catalogus, boekdetailpagina en het leerpad uit. De volgende ontwerpvraag is of lezers begrijpen welk boek bij hun niveau past en welke ondersteuning erop volgt.")}</p></div>
      </section>

      <footer className="tc-footer">
        <p>{tx("Volgende case / Conceptproject")}</p>
        <a href={localeHref("/cases/mirqa", locale)}><span>MIRQA</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
