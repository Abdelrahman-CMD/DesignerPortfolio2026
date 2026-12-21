"use client";

import Image from "next/image";
import { CaseImageLink } from "./CaseImageLink";
import { caseCount, casePosition, nextVisibleCase } from "../data/caseVisibility";
import { useLayoutEffect, useRef } from "react";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import { LanguageSwitcher, Locale, localeHref } from "../i18n";
import { CaseDecisions } from "./CaseDecisions";
import { projectVisualSystem } from "../data/visualSystems";
import { ChapterContents, ChapterHeading, ChapterNotes, type CaseChapter } from "./CaseChapters";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { initCaseMotion } from "./caseScrollStory";

import { CaseNavMotion } from "./CaseNavMotion";
const mirqaChapters = [
  { id: "case-context", nl: "De vraag", en: "The question", title: { nl: "Van gebedstijd naar vertrektijd", en: "From prayer time to departure time" } },
  { id: "case-decisions", nl: "Ontwerpkeuzes", en: "Design decisions", title: { nl: "Eén tijd om op te handelen", en: "One time to act on" } },
  { id: "case-process", nl: "Onboarding", en: "Onboarding", title: { nl: "Begin met het gebed dat je wilt halen", en: "Start with the prayer you want to make" } },
  { id: "case-evidence", nl: "Dagelijks gebruik", en: "Daily use", title: { nl: "Van moskeekeuze naar begeleiding", en: "From choosing a mosque to guidance" } },
  { id: "case-outcome", nl: "Volgende stap", en: "Next step", title: { nl: "Op weg naar TestFlight", en: "Preparing for TestFlight" } },
] as const satisfies readonly CaseChapter[];

const mirqaNotes = [
  { title: { nl: "Waar het begon", en: "Where it started" }, body: { nl: "Ik rekende steeds opnieuw uit hoe laat ik naar de moskee moest vertrekken. Door werk of veranderende plannen raakte ik dat moment uit het oog.", en: "I kept recalculating when to leave for the mosque. Work or a change of plans could make me lose track of that moment." } },
  { title: { nl: "De ontwerpvraag", en: "The design question" }, body: { nl: "Kan één vertrektijd helpen om je dag rond een gekozen gebed in te delen?", en: "Can one departure time help you arrange your day around a chosen prayer?" } },
  { title: { nl: "Mijn bijdrage", en: "My contribution" }, body: { nl: "Ik bepaalde de productrichting en ontwierp het interfacesysteem, de onboarding, de moskeezoeker en de vertrekplanning.", en: "I set the product direction and designed the interface system, onboarding, mosque finder and departure planner." } },
];

const content = {
  nl: {
    kicker: "Concept in ontwikkeling",
    title: ["MIRQA", "Wanneer moet", "ik vertrekken?"],
    summary:
      "Met MIRQA onderzoek ik hoe een rustige mobiele companion de stap van intentie naar moskeebezoek kan ondersteunen: welk gebed wil je halen, naar welke moskee ga je en wanneer moet je vertrekken?",
    meta: [
      ["Vertrekpunt", "Zelf geïnitieerde productkans"],
      ["Mijn rol", "Productstrategie · productverkenning · UX/UI"],
      ["Status", "In ontwikkeling"],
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
        body: "MIRQA begon met een vraag uit mijn eigen dag: hoe laat moet ik weg om een gebed in de moskee te halen? Die vraag leidde tot een app die gebedstijd, voorbereiding en reistijd samenbrengt in één vertrekmoment. MIRQA werkt toe naar TestFlight, zodat mensen die hun vertrek naar de moskee willen plannen de app binnenkort in hun eigen routine kunnen uitproberen. Dan wil ik zien of het vertrekadvies duidelijk is en hen helpt op tijd de deur uit te gaan.",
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
      ["My role", "Product strategy · concept exploration · UX/UI"],
      ["Status", "In development"],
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
        body: "MIRQA began with a question from my own day: when do I need to leave to make it to prayer at the mosque? That question led to an app that combines prayer time, preparation and travel into one departure time. MIRQA is moving towards TestFlight so people planning a mosque visit can soon try it as part of their own routine. I want to see whether the departure advice is clear and helps them head out on time.",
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

const mosqueScreens = ["onboarding-mosque", "mosque-map", "mosque-list"] as const;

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
        <CaseSectionIndex locale={locale} sections={mirqaChapters} />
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

      <div className="tc-story-chapters">
      <ChapterContents chapters={mirqaChapters} locale={locale} />
      <section className="tc-story-chapter" id="case-context" aria-labelledby="case-context-heading">
        <ChapterHeading chapter={mirqaChapters[0]} number={1} locale={locale} />
        <ChapterNotes notes={mirqaNotes} locale={locale} />
      </section>

      <CaseDecisions locale={locale} heading={<ChapterHeading chapter={mirqaChapters[1]} number={2} locale={locale} titleId="case-decisions-title" />} system={projectVisualSystem("mirqa", locale)} visualNote={
        <aside className="tc-story-process-note" aria-labelledby="mirqa-time-example">
        <h3 id="mirqa-time-example">{locale === "en" ? "Two times in the departure plan" : "Twee tijden in het vertrekplan"}</h3>
        <p>{locale === "en"
          ? "The planned arrival at 20:24 leaves four minutes before the congregational prayer at 20:28. The displayed departure advice of 20:03 matches the call to prayer at 20:23 minus seven minutes of preparation, nine of travel and four of breathing room. The screen highlights ‘at adhān’. I would make the reference time explicit and clarify whether 20:03 means start getting ready or head out."
          : "De geplande aankomst om 20:24 geeft vier minuten marge vóór het gezamenlijke gebed om 20:28. Het vertrekadvies van 20:03 komt overeen met de oproep om 20:23 min zeven minuten voorbereiding, negen minuten reistijd en vier minuten rustmarge. Op het scherm is ‘bij de adhān’ geselecteerd. Ik zou expliciet maken vanaf welke tijd de app rekent en of 20:03 betekent dat je begint met voorbereiden of de deur uitgaat."}</p>
      </aside>
      } visual={{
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
            ? "I combined prayer time, travel, preparation and a buffer into a single departure time. The reminder uses that time, and Plan lets people adjust the assumptions behind it."
            : "Ik bracht gebedstijd, reistijd, voorbereiding en rustmarge samen in één vertrektijd. De herinnering volgt dat moment. In Plan zijn de onderdelen van de berekening aan te passen.",
        },
        {
          title: locale === "en" ? "Show uncertainty about a prayer space" : "Onzekerheid over een gebedsruimte zichtbaar maken",
          body: locale === "en"
            ? "MIRQA flags uncertainty in its source data. If a location’s source is unclear, the app leaves the choice with the user."
            : "MIRQA maakt onzekerheid in de brondata zichtbaar. Bij een onduidelijke herkomst laat de app de keuze voor die locatie aan de gebruiker.",
        },
      ]} />

      <section className="tc-story-chapter" id="case-process" aria-labelledby="case-process-heading">
        <ChapterHeading chapter={mirqaChapters[2]} number={3} locale={locale} />
        <p className="tc-story-chapter-lead">{copy.cards[0].body}</p>
        <p className="tc-story-hand-note">{locale === "en" ? "One decision on each screen" : "Eén beslissing per scherm"}</p>
        <div className="tc-mirqa-onboarding-grid">
          {proofImages.map((src, index) => (
            <figure key={src}>
              <CaseImageLink src={src} label={copy.proofLabels[index]}>
                <Image src={src} alt="" width={1226} height={976} sizes="(max-width: 760px) 90vw, 42vw" />
              </CaseImageLink>
              <figcaption>{copy.proofLabels[index]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="tc-story-chapter" id="case-evidence" aria-labelledby="case-evidence-heading">
        <ChapterHeading chapter={mirqaChapters[3]} number={4} locale={locale} />
        <p className="tc-story-chapter-lead">{locale === "en"
          ? "The map and list show the same mosque selection. On the map, location comes first. The list shows the names, addresses and distances in one view."
          : "De kaart en lijst tonen dezelfde moskeeselectie. Op de kaart staat de ligging centraal. De lijst geeft namen, adressen en afstanden in één overzicht."}</p>
        <div className="tc-mirqa-mosque-grid">
          {mosqueScreens.map((name, index) => {
            const src = screenSource(`/projects/mirqa/screens/${name}.webp`);
            const label = (locale === "en" ? ["Usual mosque", "Map", "List"] : ["Vaste moskee", "Kaart", "Lijst"])[index];
            return (
              <figure key={name}>
                <CaseImageLink src={src} label={label}>
                  <Image src={src} alt="" width={640} height={1392} sizes="(max-width: 760px) 27vw, 230px" />
                </CaseImageLink>
                <figcaption>{label}</figcaption>
              </figure>
            );
          })}
        </div>
        <div className="tc-story-delivery tc-mirqa-follow-up">
          <div>
            <h3>{locale === "en" ? "After the visit" : "Na het bezoek"}</h3>
            <p>{locale === "en"
              ? "Reflection helps people notice patterns. The guide keeps practical information for mosque visits in one place."
              : "Terugblik helpt patronen te herkennen. De gids brengt praktische informatie voor het moskeebezoek samen."}</p>
          </div>
          <div className="tc-mirqa-mosque-grid tc-mirqa-follow-up-grid">
            {["reflection", "guide"].map((name, index) => {
              const src = screenSource(`/projects/mirqa/screens/${name}.webp`);
              const label = (locale === "en" ? ["Reflection", "Guide"] : ["Terugblik", "Gids"])[index];
              return (
                <figure key={name}>
                  <CaseImageLink src={src} label={label}>
                    <Image src={src} alt="" width={640} height={1392} sizes="(max-width: 760px) 40vw, 220px" />
                  </CaseImageLink>
                  <figcaption>{label}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section className="tc-story-chapter" id="case-outcome" aria-labelledby="case-outcome-heading">
        <ChapterHeading chapter={mirqaChapters[4]} number={5} locale={locale} />
        <p className="tc-story-chapter-lead">{copy.cards[5].body}</p>
      </section>
      </div>

      <footer className="tc-footer">
        <p>{copy.footerKicker}</p>
        <a href={localeHref(`/cases/${nextCase.slug}`, locale)}><span>{nextCase.name}</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
