"use client";

import Image from "next/image";
import { caseCount, casePosition, nextVisibleCase } from "../data/caseVisibility";
import { useLayoutEffect, useRef } from "react";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import { LanguageSwitcher, Locale, localeHref, translateText } from "../i18n";
import { CaseResearchEvidence } from "./CaseResearchEvidence";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { CaseStyleGuide, type CaseStyleGuideData } from "./CaseStyleGuide";
import { initCaseMotion } from "./caseScrollStory";
import { TareeqiDemo } from "./TareeqiDemo";
import { CaseNavMotion } from "./CaseNavMotion";

const tareeqiStyleGuide: CaseStyleGuideData = {
  project: "Tareeqi",
  logo: "/projects/tareeqi-2026/logo.webp",
  logoAlt: "Tareeqi logo",
  displayFont: "Canela Text",
  displayUse: "Headlines / verhalen",
  interfaceFont: "Inter + Work Sans",
  interfaceSpecimen: { fonts: [{ family: "Inter", weight: 500 }, { family: "Work Sans", weight: 500 }] },
  interfaceUse: "Interface / navigatie",
  variant: "tareeqi",
  colors: [
    { name: "Light cream", value: "#F9F6F0", ink: "#2D2A26" },
    { name: "Dark nude", value: "#EEF3ED", ink: "#2D2A26" },
    { name: "Brown", value: "#5D3A20", ink: "#FFF9EE" },
    { name: "Dark chocolate", value: "#2D2A26", ink: "#FFF9EE" },
  ],
};

const mapImage = "/projects/tareeqi-2026/map-desktop.webp";

const decisions = [
  {
    key: "city",
    title: { nl: "Begin met de stad", en: "Start with the city" },
    reason: {
      nl: "Ik plaatste de keuze tussen Mekka en Medina vóór de kaart. Zo kan een pelgrim de zoektocht afbakenen voordat die plekken gaat vergelijken.",
      en: "I put the choice between Mecca and Medina before the map. This lets pilgrims narrow the search before they start comparing places.",
    },
  },
  {
    key: "map",
    title: { nl: "Vind een passende plek", en: "Find a place that fits" },
    reason: {
      nl: "Mensen in mijn omgeving die op bedevaart waren geweest, vertelden dat ze soms een rustige plek zochten om bij te komen van de drukte. Via lokale tips kwamen ze ook op plekken buiten de bekende stops. Ik zette filters naast de kaart, zodat reizigers kunnen zoeken op wat op dat moment past en tegelijk de omgeving in beeld houden",
      en: "People I know who had made the pilgrimage told me they sometimes wanted a quiet place to recover from the crowds. Local tips helped them find places beyond the popular stops. I put filters alongside the map so travellers can look for a place that fits the moment while keeping the area in view.",
    },
  },
  {
    key: "places",
    title: { nl: "Vergelijk plekken op wat ze bieden", en: "Compare places by their features" },
    reason: {
      nl: "Onder de kaart staan thema’s als kindvriendelijk en rustig, met kaarten die iets zeggen over de plek zelf. Ik gebruikte de kaart voor de ligging en de plekkaarten voor de praktische details.",
      en: "Below the map, themes such as child-friendly and quiet sit above cards that describe each place. I kept the map for location and put the practical details in the place cards.",
    },
  },
] as const;

export function CaseExperience({ locale = "nl" }: { locale?: Locale }) {
  const nextCase = nextVisibleCase("tareeqi");
  const root = useRef<HTMLElement>(null);
  const tx = (value: string) => translateText(locale, value);
  const localizedStyleGuide = {
    ...tareeqiStyleGuide,
    displayUse: locale === "en" ? "Editorial headings and longer stories have a more expressive reading voice." : "Verhalende koppen en langere teksten krijgen een uitgesproken leesritme.",
    interfaceUse: locale === "en" ? "Compact labels give search, filters and place previews their own rhythm." : "Compacte labels structureren het zoekveld, de filters en de plekpreview.",
    colors: tareeqiStyleGuide.colors.map((color, index) => ({
      ...color,
      name: (locale === "en" ? ["Light cream", "Pale green", "Brown", "Dark ink"] : ["Licht crème", "Lichtgroen", "Bruin", "Donkere inkt"])[index],
      use: (locale === "en"
        ? ["Light background for reading", "A cool surface alongside the map", "An accent for editorial emphasis", "Dark text on light surfaces"]
        : ["Lichte achtergrond voor langere tekst", "Koel vlak naast de kaart", "Accent in de redactionele stijl", "Donkere tekst op lichte vlakken"])[index],
    })),
  };

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    return initCaseMotion(element);
  }, []);

  return (
    <main ref={root} className="tc-page" data-motion-project="tareeqi" data-case-motion="pending">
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
        <div className="tc-nav-actions"><span>{casePosition("tareeqi")} / {caseCount}</span><LanguageSwitcher locale={locale} path="/cases/tareeqi" /></div>
        <CaseSectionIndex locale={locale} />
      </nav>

      <header className="tc-hero" id="case-overview">
        <div className="tc-hero-copy">
          <p className="tc-hero-kicker">{locale === "en" ? "Product design concept" : "Productdesignconcept"}</p>
          <h1>
            <span className="tc-title-line"><span>Tareeqi</span></span>
            <span className="tc-title-line tc-title-small"><span>{locale === "en" ? "Find a place" : "Vind een plek"}</span></span>
            <span className="tc-title-line tc-title-small"><span>{locale === "en" ? "that fits your visit." : "die bij je bezoek past."}</span></span>
          </h1>
          <p className="tc-hero-summary">{locale === "en"
            ? "Where is it? Why is this place right for me today? Tareeqi explores that second question through a discovery map for pilgrims in Mecca and Medina."
            : "Waar is het? Waarom past deze plek vandaag bij mij? Tareeqi verkent die tweede vraag met een kaart voor pelgrims in Mekka en Medina."}</p>
          <dl className="tc-hero-meta">
            <div><dt>{tx("Vertrekpunt")}</dt><dd>{locale === "en" ? "Recurring stories · proto-personas" : "Terugkerende verhalen · proto-persona’s"}</dd></div>
            <div><dt>{tx("Mijn rol")}</dt><dd>Product strategy · UX/UI</dd></div>
            <div><dt>{tx("Status")}</dt><dd>{locale === "en" ? "Untested concept" : "Ongetoetst concept"}</dd></div>
          </dl>
          <div className="tc-tareeqi-hero-actions">
            <a className="tc-tareeqi-action" href="#case-process">{locale === "en" ? "See how it works" : "Bekijk hoe het werkt"}</a>
            <a href="#case-outcome">{locale === "en" ? "Try the demo" : "Probeer de demo"} <ArrowUpRight aria-hidden="true" size={16} /></a>
          </div>
        </div>
        <figure className="tc-hero-media tc-tareeqi-hero-art">
          <div className="tc-tareeqi-detail tc-tareeqi-detail-map">
            <Image src={mapImage} alt={locale === "en" ? "Tareeqi’s discovery map with categories and a place preview" : "Tareeqi’s ontdekkingskaart met categorieën en een plekpreview"} width={1500} height={5278} priority sizes="(max-width: 760px) 94vw, 75vw" />
          </div>
          <figcaption>{locale === "en" ? "Discovery map for Mecca and Medina" : "Ontdekkingskaart voor Mekka en Medina"}</figcaption>
        </figure>
      </header>

      <section className="tc-snapshot" id="case-context" aria-labelledby="tc-snapshot-title">
        <header>
          <p>Context</p>
          <h2 id="tc-snapshot-title">{locale === "en" ? "What pilgrims need to know about a place" : "Wat pelgrims over een plek willen weten"}</h2>
        </header>
        <div className="tc-snapshot-grid">
          <article><span>{tx("Probleem")}</span><p>{locale === "en" ? "Useful details about quiet places, bookshops and family facilities are scattered across tips and posts." : "Informatie over rustige plekken, boekwinkels en voorzieningen voor gezinnen zit verspreid over tips en berichten."}</p></article>
          <article><span>{locale === "en" ? "Design question" : "Ontwerpvraag"}</span><p>{locale === "en" ? "Can a traveller use the time, company and needs of the moment to narrow down where to go?" : "Kan een reiziger op basis van tijd, gezelschap en behoeften bepalen welke plek nu past?"}</p></article>
        </div>
      </section>

      <section className="tc-tareeqi-flow" id="case-process" aria-labelledby="tareeqi-flow-title">
        <header className="tc-tareeqi-chapter">
          <p>{locale === "en" ? "Design decisions" : "Ontwerpbeslissingen"}</p>
          <h2 id="tareeqi-flow-title">{locale === "en" ? "How travellers choose a place" : "Hoe reizigers een plek kiezen"}</h2>
        </header>
        {decisions.map(({ key, title, reason }) => (
          <article className={`tc-tareeqi-step tc-tareeqi-step-${key}`} key={key}>
            <header>
              <h3>{title[locale]}</h3>
              <p>{reason[locale]}</p>
            </header>
            {key === "map" ? (
              <>
              <div className="tc-tareeqi-comparison">
                <figure>
                  <div className="tc-tareeqi-detail">
                    <Image src="/projects/tareeqi-2026/map-wireframe.jpg" width={2880} height={2370} alt={locale === "en" ? "Map wireframe with a search field and filters beside a placeholder map" : "Kaart-wireframe met een zoekveld en filters naast een kaartplaceholder"} sizes="(max-width: 760px) 94vw, 48vw" />
                  </div>
                  <figcaption><h4>Wireframe</h4><p>{locale === "en" ? "Search above the map. Categories on the left." : "Zoeken boven de kaart. Categorieën links."}</p></figcaption>
                </figure>
                <figure>
                  <div className="tc-tareeqi-detail tc-tareeqi-detail-map">
                    <Image src={mapImage} width={1500} height={5278} alt={locale === "en" ? "Detailed map with category filters, markers and a place preview" : "Uitgewerkte kaart met categoriefilters, markeringen en een plekpreview"} sizes="(max-width: 760px) 94vw, 48vw" />
                  </div>
                  <figcaption><h4>{locale === "en" ? "Hi-fi design" : "Uitgewerkt ontwerp"}</h4><p>{locale === "en" ? "The same layout gains street detail, category markers and a place preview." : "Dezelfde indeling krijgt straten, categoriemarkeringen en een plekpreview."}</p></figcaption>
                </figure>
              </div>
              <div className="tc-tareeqi-visual-note" id="case-visual-decision">
                <h4>{locale === "en" ? "A fixed frame around the map" : "Een vast kader rond de kaart"}</h4>
                <p>{locale === "en"
                  ? "I kept search and categories on light, quiet surfaces around the detailed map. The map shows where a place is. The preview gives it a name and a short description in a fixed position. The type system follows that split: Canela Text for editorial headings, with Inter and Work Sans for compact controls and labels."
                  : "Ik hield zoeken en categorieën op lichte, rustige vlakken rond de gedetailleerde kaart. De kaart toont waar een plek ligt. De preview geeft die plek op een vaste positie een naam en korte beschrijving. De typografie volgt die verdeling: Canela Text voor verhalende koppen, Inter en Work Sans voor compacte bediening en labels."}</p>
              </div>
              </>
            ) : (
              <div className={`tc-tareeqi-detail tc-tareeqi-detail-${key}`}>
                <Image src={mapImage} alt={title[locale]} width={1500} height={5278} sizes="(max-width: 760px) 94vw, 75vw" />
              </div>
            )}
          </article>
        ))}
        <p>{locale === "en"
          ? "For the next prototype I would connect the filters to a shorter list, show who recommended each place and when, and make a route available offline."
          : "In het volgende prototype zou ik de filters koppelen aan een kortere lijst, bij elke plek tonen wie die heeft aanbevolen en wanneer, en een route offline beschikbaar maken."}</p>
        <CaseStyleGuide data={localizedStyleGuide} locale={locale} />
      </section>

      <CaseResearchEvidence variant="tareeqi" locale={locale} />

      <section className="tc-tareeqi-flow tc-tareeqi-iterations" id="case-evidence" aria-labelledby="tareeqi-iterations-title">
        <header className="tc-tareeqi-chapter">
          <p>{locale === "en" ? "Design process" : "Ontwerpproces"}</p>
          <h2 id="tareeqi-iterations-title">{locale === "en" ? "From rough sketch to interface" : "Van eerste schets naar interface"}</h2>
        </header>

        <figure>
          <figcaption>
            <h3>{locale === "en" ? "Original sketch" : "Originele schets"}</h3>
            <p>{locale === "en" ? "The first sketch lays out the home page, the city choice, the map and a sitemap on one sheet." : "De eerste schets brengt de homepage, stadskeuze, kaart en sitemap op één blad samen."}</p>
          </figcaption>
          <Image className="tc-tareeqi-sketch" src="/projects/tareeqi-2026/original-sketch.jpg" width={1694} height={1244} alt={locale === "en" ? "Original hand-drawn Tareeqi website sketch" : "Originele handgetekende schets van de Tareeqi-website"} sizes="(max-width: 760px) 94vw, 48rem" />
        </figure>

        <h3>{locale === "en" ? "Two ways to present the features" : "Twee manieren om de functies te presenteren"}</h3>
        <p>{locale === "en" ? "Both explorations use the same tile arrangement and put the Tareeqi logo at the centre." : "Beide verkenningen gebruiken dezelfde tegelindeling en plaatsen het Tareeqi-logo centraal."}</p>
        <div className="tc-tareeqi-comparison">
          <figure>
            <Image src="/projects/tareeqi-2026/feature-tiles-compact.png" width={822} height={691} alt={locale === "en" ? "Feature tiles with compact labels and descriptions" : "Functietegels met compacte labels en beschrijvingen"} sizes="(max-width: 760px) 94vw, 34rem" />
            <figcaption><h4>{locale === "en" ? "Compact tiles" : "Compacte tegels"}</h4><p>{locale === "en" ? "Short headings and descriptions carry most of the information. One tile includes a small icon." : "Korte koppen en beschrijvingen dragen de meeste informatie. Eén tegel heeft een klein pictogram."}</p></figcaption>
          </figure>
          <figure>
            <Image src="/projects/tareeqi-2026/feature-tiles-illustrated.png" width={822} height={837} alt={locale === "en" ? "Feature tiles with numbers, illustrations and a row of supporting notes" : "Functietegels met nummers, illustraties en aanvullende toelichting"} sizes="(max-width: 760px) 94vw, 34rem" />
            <figcaption><h4>{locale === "en" ? "Illustrated tiles" : "Geïllustreerde tegels"}</h4><p>{locale === "en" ? "Numbers and line illustrations sit above the headings. An extra block below the grid lists supporting features." : "Nummers en lijnillustraties staan boven de koppen. Onder het raster staat een extra blok met ondersteunende functies."}</p></figcaption>
          </figure>
        </div>
        <p>{locale === "en" ? "The features described in these tiles, including offline access, are concept proposals." : "De functies in deze tegels, waaronder offline toegang, zijn conceptvoorstellen."}</p>
      </section>

      <TareeqiDemo locale={locale} mapImage={mapImage} />

      <footer className="tc-footer">
        <p>{tx("Volgende case / Concept Solution")}</p>
        <a href={localeHref(`/cases/${nextCase.slug}`, locale)}><span>{nextCase.name}</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
