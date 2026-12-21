"use client";

import Image from "next/image";
import { caseCount, casePosition, nextVisibleCase } from "../data/caseVisibility";
import { CSSProperties, useLayoutEffect, useRef } from "react";
import AlarmClock from "lucide-react/icons/alarm-clock";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import BellOff from "lucide-react/icons/bell-off";
import CheckCircle2 from "lucide-react/icons/check-circle-2";
import { LanguageSwitcher, Locale, localeHref } from "../i18n";
import { CaseDecisions } from "./CaseDecisions";
import { projectVisualSystem } from "../data/visualSystems";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { initCaseMotion } from "./caseScrollStory";

import { CaseNavMotion } from "./CaseNavMotion";
const content = {
  nl: {
    kicker: "Concept in ontwikkeling",
    title: ["MIRQA", "Wanneer moet", "ik vertrekken?"],
    summary:
      "Met MIRQA onderzoek ik hoe een rustige mobiele companion de stap van intentie naar moskeebezoek kan ondersteunen: welk gebed wil je halen, naar welke moskee ga je en wanneer moet je vertrekken?",
    meta: [
      ["Vertrekpunt", "Zelf geïnitieerde productkans"],
      ["Mijn rol", "Productstrategie · UX research · UX/UI"],
      ["Status", "In ontwikkeling · Coming soon"],
    ],
    heroCaption: "Thuisscherm / vertrekadvies voor Maghrib",
    heroAlt: "MIRQA thuisscherm met het vertrekadvies en de opbouw van het reisplan voor Maghrib",
    premiseKicker: "Gedrag ondersteunen zonder geloof te gamificeren",
    premiseTitle:
      "Ik begon niet met meer meldingen. Ik begon met de vraag waarom een goede intentie onderweg toch verloren gaat.",
    premiseNotes: ["Eén gebed als doel", "Vertrektijd in plaats van aftellen", "Geen scores of publieke prestaties"],
    cards: [
      {
        eyebrow: "Onboarding / intentie en vertrouwen",
        title: "Kies het gebed waarvoor je wilt vertrekken.",
        body: "Vier schermen bouwen vertrouwen stap voor stap op: eerst de productbelofte, daarna een naam alleen voor de aanspreekvorm, één focusgebed als haalbaar begin en locatie pas wanneer de opbrengst duidelijk is. Ieder scherm vraagt één beslissing en houdt de gebruiker in controle.",
        note: "Eerst begrijpen wat MIRQA toevoegt. Daarna pas iets kiezen of delen.",
        imageAlt: "Vier MIRQA-schermen voor welkom, aanspreekvorm, focusgebed en locatiebevestiging",
        tone: "mirqa-paper",
      },
      {
        eyebrow: "Moskee kiezen / overzicht en toegankelijkheid",
        title: "Kies een moskee op de kaart of in de lijst.",
        body: "De vaste moskee verbindt de onboarding met het dagelijkse vertrekplan. Daarna biedt de zoeker geografisch overzicht op de kaart en dezelfde resultaten scanbaar in een lijst. Selectie, volgorde, afstand en bronzekerheid blijven gelijk, zodat toegankelijkheid nooit een tweederangs ervaring wordt.",
        note: "De vorm mag veranderen. De kwaliteit van de beslissing niet.",
        imageAlt: "Drie MIRQA-schermen voor een vaste moskee, kaartweergave en gelijkwaardige lijstweergave",
        tone: "mirqa-clay",
      },
      {
        eyebrow: "Dagelijks gebruik / vertrekken en terugkijken",
        title: "Bereken je vertrektijd en kijk na afloop terug.",
        body: "Het homescherm vertaalt gebedstijd, reistijd, voorbereiding en rustmarge naar één vertrekmoment. In Plan kan de gebruiker die logica aanpassen; Terugblik zoekt patronen zonder scores en Gids geeft alleen context die rondom het moskeebezoek direct bruikbaar is.",
        note: "Niet vaker openen, maar op het juiste moment beter ondersteunen.",
        imageAlt: "Vier MIRQA-schermen voor home, vertrekplanning, terugblik en praktische begeleiding",
        tone: "mirqa-sand",
      },
      {
        eyebrow: "Moskee ontdekken",
        title: "Dezelfde moskeeën op de kaart en in de lijst",
        body: "De kaart geeft geografisch overzicht; de lijst maakt dezelfde resultaten scanbaar met adres en afstand. De volgorde en selectie blijven gelijk. MIRQA benoemt onzekerheid in brondata en kiest nooit automatisch een gebedsruimte wanneer de herkomst niet betrouwbaar genoeg is.",
        note: "Toegankelijkheid verandert de vorm, niet de inhoud of de kwaliteit van de keuze.",
        image: "/projects/mirqa/mosque-map.jpg",
        imageAlt: "MIRQA kaartweergave voor het kiezen van een moskee",
        tone: "mirqa-ink",
      },
      {
        eyebrow: "Het interfacesysteem",
        title: "Eén hoofdactie per scherm",
        body: "Een redactionele serif vertraagt waar betekenis nodig is; de interface blijft compact en voorspelbaar. Warm ivoor, klei en zachte contrasten ondersteunen focus. Eén primaire actie per scherm bewaakt het tempo van de onboarding en voorkomt beslisruis.",
        note: "In de onboarding staat de volgende actie op een vaste plek.",
        tone: "mirqa-dark",
        styleGuide: true,
      },
      {
        eyebrow: "Wat nog bewezen moet worden",
        title: "Hoe begrijpen gebruikers het vertrekadvies?",
        body: "MIRQA is nog niet gelanceerd. De volgende productfase draait om bruikbaarheid in de echte context: begrijpen mensen de vertreklogica, vertrouwen zij de moskeedata en helpt één gekozen gebed hen daadwerkelijk om vaker op tijd te vertrekken?",
        note: "De schermen maken de hypothese concreet. Gebruik in de praktijk moet de waarde bewijzen.",
        image: "/projects/mirqa/mosque-list.jpg",
        imageAlt: "MIRQA lijstweergave als toegankelijk alternatief voor de kaart",
        tone: "mirqa-rust",
      },
    ],
    featureLabels: ["Eén haalbaar doel", "Geen streaks", "Duidelijke voortgang"],
    accessLabels: ["Kaart", "Gelijkwaardige lijst", "Bronzekerheid zichtbaar"],
    systemCaption: "Iowan Old Style brengt betekenis. Inter houdt iedere keuze rustig, compact en herkenbaar.",
    validation: [
      "Begrijpen mensen direct hoe de vertrektijd tot stand komt?",
      "Blijft de moskeekeuze betrouwbaar bij onvolledige brondata?",
      "Helpt één gekozen gebed om intentie vaker in gedrag om te zetten?",
    ],
    proofKicker: "Productbeslissingen / zichtbaar gemaakt",
    proofTitle: ["Vier kernmomenten.", "Eén rustige flow.", "Een product in beweging."],
    proofBody:
      "De vier schermen laten zien wat MIRQA eerst uitlegt en welke keuzes iemand maakt voordat het vertrekadvies kan worden berekend.",
    proofLabels: [
      "Onboarding / belofte",
      "Onboarding / aanspreekvorm",
      "Onboarding / gebedskeuze",
      "Onboarding / locatie bevestigd",
      "Onboarding / vaste moskee",
      "Moskee kiezen / kaart",
      "Moskee kiezen / lijst",
    ],
    snapshotKicker: "De producthypothese",
    snapshotTitle: "Van gebedstijd naar vertrektijd.",
    storyLabel: "MIRQA producthypothese in drie keuzes",
    contributionKicker: "Mijn rol / te toetsen waarde",
    contributionTitle:
      "Een vertrekadvies dat in de praktijk getoetst kan worden",
    contributionBody:
      "Ik bepaalde de productrichting, bracht de belangrijkste gedrags- en vertrouwensmomenten in kaart, ontwierp de onboarding en moskeezoeker en bouwde het interfacesysteem rond rust en toegankelijkheid. De volgende stap is een werkende beta toetsen met echte gebruikers en beslissingen aanscherpen op gedrag in plaats van voorkeur alleen.",
    footerKicker: "Volgende case / Conceptproject",
  },
  en: {
    kicker: "Product concept in development",
    title: ["MIRQA", "When should", "I leave?"],
    summary:
      "With MIRQA, I am exploring how a calm mobile companion could support the step from intention to visiting the mosque: which prayer do you want to attend, which mosque will you go to and when should you leave?",
    meta: [
      ["Starting point", "Self-initiated product opportunity"],
      ["My role", "Product strategy · UX research · UX/UI"],
      ["Status", "In development · Coming soon"],
    ],
    heroCaption: "Home screen / departure advice for Maghrib",
    heroAlt: "MIRQA home screen with the departure time and journey breakdown for Maghrib",
    premiseKicker: "Supporting behaviour without gamifying faith",
    premiseTitle:
      "I did not start with more notifications. I started with why a good intention can still get lost before someone leaves home.",
    premiseNotes: ["One prayer as the goal", "A time to leave, not a countdown", "No scores or public performance"],
    cards: [
      {
        eyebrow: "Onboarding / intention and trust",
        title: "Choose the prayer you want to attend.",
        body: "Four screens build trust in sequence: the product promise comes first, a name is used only to personalise the conversation, one focus prayer creates an achievable starting point and location is requested only after its value is clear. Each screen asks for one decision and keeps the user in control.",
        note: "Help people understand MIRQA before asking them to choose or share anything.",
        imageAlt: "Four MIRQA screens covering the welcome, preferred name, focus prayer and location confirmation",
        tone: "mirqa-paper",
      },
      {
        eyebrow: "Choosing a mosque / overview and access",
        title: "Choose a mosque from the map or the list.",
        body: "The regular mosque connects onboarding to the everyday departure plan. The finder then offers geographic context on a map and the same results in a scannable list. Selection, order, distance and source confidence stay consistent, so the accessible alternative never becomes a lesser experience.",
        note: "The format can change. The quality of the decision should not.",
        imageAlt: "Three MIRQA screens showing a regular mosque, map view and equivalent list view",
        tone: "mirqa-clay",
      },
      {
        eyebrow: "Everyday use / leaving and reflecting",
        title: "Plan when to leave and reflect afterwards.",
        body: "Home combines prayer time, travel, preparation and a personal buffer into one time to leave. Plan makes that logic adjustable; Reflection reveals patterns without scores, while Guide offers only the context that is useful before, during and after a mosque visit.",
        note: "Not more reasons to open the app. Better support at the moment it matters.",
        imageAlt: "Four MIRQA screens for home, departure planning, reflection and practical guidance",
        tone: "mirqa-sand",
      },
      {
        eyebrow: "Finding a mosque",
        title: "The same mosques on the map and in the list",
        body: "The map provides geographic context; the list makes the same results scannable through address and distance. Order and selection remain consistent. MIRQA is honest about uncertainty in source data and never treats an unverified prayer space as a confident recommendation.",
        note: "Accessibility changes the format, not the information or the quality of the decision.",
        image: "/projects/mirqa/mosque-map.jpg",
        imageAlt: "MIRQA map view for choosing a mosque",
        tone: "mirqa-ink",
      },
      {
        eyebrow: "The interface system",
        title: "One primary action per screen",
        body: "An editorial serif slows the experience where meaning matters; the interface stays compact and predictable. Warm ivory, clay and gentle contrast protect focus. One primary action per screen keeps the onboarding clear and reduces decision noise.",
        note: "The next action stays in a consistent place throughout onboarding.",
        tone: "mirqa-dark",
        styleGuide: true,
      },
      {
        eyebrow: "What still needs to be proven",
        title: "How do users understand the departure advice?",
        body: "MIRQA has not launched yet. The next product phase is about real-world usability: do people understand the departure logic, trust the mosque data and find that one chosen prayer genuinely helps them leave on time more often?",
        note: "The screens make the hypothesis tangible. Use in context has to prove the value.",
        image: "/projects/mirqa/mosque-list.jpg",
        imageAlt: "MIRQA list view as an accessible alternative to the map",
        tone: "mirqa-rust",
      },
    ],
    featureLabels: ["One achievable goal", "No streaks", "Clear progress"],
    accessLabels: ["Map", "Equivalent list", "Visible source confidence"],
    systemCaption: "Iowan Old Style adds meaning. Inter keeps every choice calm, compact and familiar.",
    validation: [
      "Do people understand how their departure time is calculated?",
      "Does mosque selection remain trustworthy when source data is incomplete?",
      "Can one chosen prayer help turn intention into action more often?",
    ],
    proofKicker: "Product decisions / made visible",
    proofTitle: ["Four defining moments.", "One calm flow.", "A product in motion."],
    proofBody:
      "These four screens show what MIRQA explains and what people choose before it can calculate when to leave.",
    proofLabels: [
      "Onboarding / promise",
      "Onboarding / how to address you",
      "Onboarding / prayer choice",
      "Onboarding / location confirmed",
      "Onboarding / regular mosque",
      "Choosing a mosque / map",
      "Choosing a mosque / list",
    ],
    snapshotKicker: "The product hypothesis",
    snapshotTitle: "From prayer time to departure time.",
    storyLabel: "MIRQA product hypothesis in three choices",
    contributionKicker: "My role / value to validate",
    contributionTitle:
      "Testing the departure advice in everyday use",
    contributionBody:
      "I set the product direction, mapped the key behaviour and trust moments, designed the onboarding and mosque finder, and built an interface system around calm and accessibility. The next step is to test a working beta with real users and refine decisions around observed behaviour, not preference alone.",
    footerKicker: "Next case / Concept project",
  },
} as const;

const images = [
  "/projects/mirqa/onboarding-welcome.jpg",
  "/projects/mirqa/onboarding-name.jpg",
  "/projects/mirqa/onboarding-prayer.jpg",
  "/projects/mirqa/onboarding-location.jpg",
  "/projects/mirqa/onboarding-mosque.jpg",
  "/projects/mirqa/mosque-map.jpg",
  "/projects/mirqa/mosque-list.jpg",
] as const;

const cardScreenGroups = [
  [
    "/projects/mirqa/screens/onboarding-welcome.webp",
    "/projects/mirqa/screens/onboarding-name.webp",
    "/projects/mirqa/screens/onboarding-prayer.webp",
    "/projects/mirqa/screens/onboarding-location.webp",
  ],
  [
    "/projects/mirqa/screens/onboarding-mosque.webp",
    "/projects/mirqa/screens/mosque-map.webp",
    "/projects/mirqa/screens/mosque-list.webp",
  ],
  [
    "/projects/mirqa/screens/home.webp",
    "/projects/mirqa/screens/plan.webp",
    "/projects/mirqa/screens/reflection.webp",
    "/projects/mirqa/screens/guide.webp",
  ],
] as const;

export function MirqaExperience({ locale = "nl" }: { locale?: Locale }) {
  const nextCase = nextVisibleCase("mirqa");
  const root = useRef<HTMLElement>(null);
  const copy = content[locale];
  const screenSource = (src: string) => locale === "en"
    ? `/projects/mirqa/en/${src.split("/").pop()!.replace(/\.(jpg|webp)$/, ".webp")}`
    : src;
  const proofImages = images.slice(0, 4).map((src) => locale === "en"
    ? `/projects/mirqa/en/details/${src.split("/").pop()!.replace(/\.jpg$/, ".webp")}`
    : src);
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    return initCaseMotion(element, { heroParallax: 5 });
  }, []);

  return (
    <main ref={root} className="tc-page tc-page-mirqa" data-motion-project="mirqa" data-case-motion="pending">
      <a className="skip-link" href="#case-context">{locale === "en" ? "Skip to the case study" : "Ga naar de case"}</a>

      <CaseNavMotion />
      <nav className="tc-nav" aria-label={locale === "en" ? "Case study navigation" : "Case navigatie"}>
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
        <a href={localeHref("/#werk", locale)} aria-label={locale === "en" ? "All case studies" : "Alle cases"}><ArrowLeft aria-hidden="true" /> <span className="tc-nav-terug-tekst">{locale === "en" ? "All case studies" : "Alle cases"}</span></a>
        <div className="tc-nav-actions"><span>{casePosition("mirqa")} / {caseCount}</span><LanguageSwitcher locale={locale} path="/cases/mirqa" /></div>
        <CaseSectionIndex locale={locale} />
      </nav>

      <header className="tc-hero" id="case-overview">
        <div className="tc-hero-copy">
          <p className="tc-hero-kicker">{copy.kicker}</p>
          <h1>
            <span className="tc-title-line"><span>{copy.title[0]}</span></span>
            <span className="tc-title-line tc-title-small"><span>{copy.title[1]}</span></span>
            <span className="tc-title-line tc-title-small"><span>{copy.title[2]}</span></span>
          </h1>
          <p className="tc-hero-summary">{copy.summary}</p>
          <dl className="tc-hero-meta">
            {copy.meta.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
        <figure className="tc-hero-media tc-mirqa-departure">
          <Image src={locale === "en" ? "/projects/mirqa/en/hero.webp" : "/projects/mirqa/mirqa-case-hero.webp"} alt="" fill priority sizes="(max-width: 760px) 94vw, 58vw" />
          <div className="tc-mirqa-departure-screen">
            <Image src={screenSource("/projects/mirqa/screens/home.webp")} alt={copy.heroAlt} width={640} height={1392} priority sizes="(max-width: 760px) 80vw, 320px" />
          </div>
          <figcaption>{copy.heroCaption}</figcaption>
        </figure>
      </header>

      <section className="tc-snapshot" id="case-context" aria-labelledby="mirqa-snapshot-title">
        <header>
          <p>{copy.snapshotKicker}</p>
          <h2 id="mirqa-snapshot-title">{copy.snapshotTitle}</h2>
        </header>
        <div className="tc-snapshot-grid">
          <div><span>{locale === "en" ? "Problem" : "Probleem"}</span><p>{copy.cards[0].note}</p></div>
          <div><span>{locale === "en" ? "Solution" : "Oplossing"}</span><p>{copy.cards[2].note}</p></div>
          <div><span>{locale === "en" ? "Status / next step" : "Status / volgende stap"}</span><p>{copy.cards[5].note}</p></div>
        </div>
      </section>

      <CaseDecisions locale={locale} system={projectVisualSystem("mirqa", locale)} visual={{
        title: locale === "en" ? "One time to act on, then the details" : "Eerst de vertrektijd, dan de berekening",
        body: locale === "en"
          ? "I gave the departure time the largest type on Home, against a dark card. On the light panel below, clay marks the reminder button. Plan uses the same accent for the departure time, with smaller, regularly spaced figures for the minutes and prayer times that explain it."
          : "Op Home kreeg de vertrektijd de grootste cijfers, op een donker vlak. Op het lichte vlak eronder markeert kleirood de herinneringsknop. In Plan krijgt de vertrektijd hetzelfde accent, met kleinere, gelijkmatig gespatieerde cijfers voor de minuten en gebedstijden die de planning verklaren.",
        screens: [
          { src: screenSource("/projects/mirqa/screens/home.webp"), alt: locale === "en" ? "Home with the departure time and reminder button" : "Home met de vertrektijd en herinneringsknop", width: 640, height: 1392 },
          { src: screenSource("/projects/mirqa/screens/plan.webp"), alt: locale === "en" ? "Plan with departure time, preparation, travel and buffer" : "Plan met vertrektijd, voorbereiding, reistijd en marge", width: 640, height: 1392 },
        ],
      }} items={[
        {
          title: locale === "en" ? "Put departure time on the home screen" : "De vertrektijd op het homescherm",
          body: locale === "en"
            ? "I wanted to plan my day around leaving for the mosque. I kept recalculating when to leave, and work or a change of plans could make me lose track of time. That is why I put one departure time on the home screen and made it possible to set a reminder for that moment."
            : "Ik wilde mijn dag kunnen indelen rond het vertrek naar de moskee. Ik rekende steeds opnieuw uit hoe laat ik weg moest, en door werk of veranderende plannen raakte ik dat moment uit het oog. Daarom zette ik één vertrektijd op het homescherm, met een herinnering die je voor dat moment kunt instellen.",
        },
        ...copy.cards.slice(3, 4).map(({ title, body }) => ({ title, body })),
      ]} />

      <section className="tc-deck" id="case-process" aria-label={copy.storyLabel}>
        {[copy.cards[0], copy.cards[1], copy.cards[2]].map((card, index) => (
          <article className={`tc-card-shell tc-tone-${card.tone}`} id={`chapter-${index + 1}`} key={card.eyebrow} style={{ "--tc-index": index + 1 } as CSSProperties}>
            <div className="tc-card">
              <span className="tc-card-dim" aria-hidden="true" />
              <div className="tc-card-copy">
                <div className="tc-card-index"><span>0{index + 1}</span><span>03</span></div>
                <p className="tc-mask tc-card-eyebrow"><span>{card.eyebrow}</span></p>
                <h2 className="tc-mask"><span>{card.title}</span></h2>
                <p className="tc-mask tc-card-body"><span>{card.body}</span></p>
                <p className="tc-mask tc-card-note"><span>{card.note}</span></p>
                {index === 0 && (
                  <>
                    <div className="tc-feature-row"><span><CheckCircle2 aria-hidden="true" /> {copy.featureLabels[0]}</span><span><BellOff aria-hidden="true" /> {copy.featureLabels[1]}</span><span><AlarmClock aria-hidden="true" /> {copy.featureLabels[2]}</span></div>
                    <a className="tc-mirqa-evidence-link" href="#case-evidence">{locale === "en" ? "View onboarding details" : "Bekijk de onboarding in detail"} <ArrowUpRight aria-hidden="true" size={16} /></a>
                  </>
                )}
              </div>
              <figure
                className={`tc-card-media tc-mirqa-screen-composition tc-mirqa-screen-composition-${index + 1}`}
                role="img"
                aria-label={card.imageAlt}
              >
                {cardScreenGroups[index].map((src, screenIndex) => (
                  <span className={`tc-mirqa-screen tc-mirqa-screen-${screenIndex + 1}`} key={src} aria-hidden="true">
                    <Image src={screenSource(src)} alt="" fill sizes="(max-width: 760px) 34vw, 22vw" />
                  </span>
                ))}
              </figure>
            </div>
          </article>
        ))}
      </section>

      <section className="tc-proof" id="case-evidence" aria-labelledby="mirqa-proof-title">
        <header className="tc-proof-heading">
          <p>{copy.proofKicker}</p>
          <h2 id="mirqa-proof-title">{copy.proofTitle[0]}<br />{copy.proofTitle[1]}<br /><em>{copy.proofTitle[2]}</em></h2>
          <p>{copy.proofBody}</p>
        </header>
        <div className="tc-proof-grid">
          {proofImages.map((src, index) => (
            <figure className="tc-proof-frame" key={src}>
              <div className="tc-proof-media"><Image src={src} alt={`${copy.proofLabels[index]}. MIRQA`} fill sizes="(max-width: 760px) 82vw, 44vw" /></div>
              <figcaption>{copy.proofLabels[index]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="tc-contribution" id="case-outcome">
        <p>{copy.contributionKicker}</p>
        <div><h2>{copy.contributionTitle}</h2><p>{copy.contributionBody}</p></div>
      </section>

      <footer className="tc-footer">
        <p>{copy.footerKicker}</p>
        <a href={localeHref(`/cases/${nextCase.slug}`, locale)}><span>{nextCase.name}</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
