"use client";

import { AtotzInboxExample } from "./AtotzInboxExample";
import Image from "next/image";
import { CaseImageLink } from "./CaseImageLink";
import { caseCount, casePosition, nextVisibleCase } from "../data/caseVisibility";
import { CSSProperties, useLayoutEffect, useRef } from "react";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import type { EditorialCase } from "../data/caseContent";
import { LanguageSwitcher, Locale, localeHref } from "../i18n";
import { HijamaCaseChapters, hijamaChapters } from "./HijamaCaseChapters";
import { ChapterContents, ChapterHeading, ChapterNotes, type CaseChapter } from "./CaseChapters";
import { CaseDecisions } from "./CaseDecisions";
import { projectVisualSystem } from "../data/visualSystems";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { initCaseMotion } from "./caseScrollStory";

import { CaseNavMotion } from "./CaseNavMotion";
type LocalCopy = { nl: string; en: string };
type ClientSlug = "hijaman-cups" | "atotz-detachering" | "oppas-by-chaima";

type ChapterImage = { src: string; width: number; height: number; label: LocalCopy };

function ClientChapterImage({ src, label, width, height, locale }: ChapterImage & { locale: Locale }) {
  return (
    <figure>
      <CaseImageLink src={src} label={`${locale === "en" ? "Open full image" : "Bekijk volledig beeld"}: ${label[locale]}`}>
        <Image src={src} width={width} height={height} alt="" sizes="(max-width: 760px) 90vw, 54vw" />
      </CaseImageLink>
      <figcaption>{label[locale]}</figcaption>
    </figure>
  );
}

type ClientStory = {
  theme: "atotz" | "oppas";
  hero: {
    kicker: LocalCopy;
    lines: readonly LocalCopy[];
    summary: LocalCopy;
    meta: readonly { label: LocalCopy; value: LocalCopy }[];
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: LocalCopy;
    caption: LocalCopy;
    annotation: LocalCopy;
  };
  workflow: { body: LocalCopy; note: LocalCopy; frame: ChapterImage };
  delivery: { body: LocalCopy; frame: ChapterImage };
  metrics: readonly { value: string; label: LocalCopy; source: LocalCopy }[];
  metricContext: LocalCopy;
  evidenceNote: LocalCopy;
};

const copy = (nl: string, en: string): LocalCopy => ({ nl, en });

const clientChapters: Record<ClientStory["theme"], readonly CaseChapter[]> = {
  atotz: [
    { id: "case-context", nl: "De opdracht", en: "The brief", title: copy("Acht sectoren, één bureau", "Eight sectors, one agency") },
    { id: "case-decisions", nl: "Ontwerpkeuzes", en: "Design decisions", title: copy("Een eigen route voor elke contactvraag", "A route for each kind of enquiry") },
    { id: "case-process", nl: "Contactflow", en: "Contact flow", title: copy("Van contactkeuze naar eerste bericht", "From contact choice to first message") },
    { id: "case-evidence", nl: "Oplevering", en: "Delivery", title: copy("Een site die AtotZ zelf kon beheren", "A site AtotZ could manage itself") },
    { id: "case-outcome", nl: "Resultaat", en: "Results", title: copy("Zichtbaarheid in Google en de eerste aanvragen", "Google visibility and the first enquiries") },
  ],
  oppas: [
    { id: "case-context", nl: "De opdracht", en: "The brief", title: copy("Wie komt er bij je thuis oppassen?", "Who will be caring for your child at home?") },
    { id: "case-decisions", nl: "Ontwerpkeuzes", en: "Design decisions", title: copy("Van gastvrije kennismaking naar gerichte intake", "From a welcoming introduction to a focused enquiry") },
    { id: "case-process", nl: "Het thuisritme", en: "The family routine", title: copy("Het gewone oppasmoment zichtbaar maken", "Show what a childcare visit looks like") },
    { id: "case-evidence", nl: "Oplevering", en: "Delivery", title: copy("Van oudervraag naar beschikbaarheid", "From a parent’s question to availability") },
    { id: "case-outcome", nl: "Resultaat", en: "Results", title: copy("Hoe ouders de site vonden", "How parents found the site") },
  ],
};

const clientBriefNotes = {
  atotz: [
    { title: copy("Waar het begon", "Where it started"), body: copy("AtotZ kreeg werk via het eigen netwerk en had nog geen website die de dienstverlening uitlegde.", "AtotZ worked through its own network and had no website explaining its services.") },
    { title: copy("Wat de site nodig had", "What the site needed"), body: copy("Acht sectoren overzichtelijk presenteren en werkgevers en kandidaten ieder een passende contactroute geven.", "Present eight sectors clearly and give employers and candidates a contact route that fits their needs.") },
    { title: copy("Mijn bijdrage", "My contribution"), body: copy("Ik schreef de teksten, ontwierp de site en bouwde die in Framer. De eerste versie ging binnen één week live.", "I wrote the copy, designed the site and built it in Framer. The first version went live within one week.") },
  ],
  oppas: [
    { title: copy("Waar het begon", "Where it started"), body: copy("Ouders moesten zich vóór het eerste appje kunnen voorstellen hoe Chaima met hun kind en het ritme thuis omgaat.", "Before sending a message, parents needed to picture how Chaima would care for their child and follow the routine at home.") },
    { title: copy("Wat de site nodig had", "What the site needed"), body: copy("Een kennismaking die haar ervaring naast praktische informatie over tarief en beschikbaarheid zet.", "An introduction that puts her experience alongside practical information on rates and availability.") },
    { title: copy("Mijn bijdrage", "My contribution"), body: copy("Ik werkte de positionering uit, ontwierp de route van kennismaking tot aanvraag en bouwde de meertalige site.", "I developed the positioning, designed the journey from introduction to enquiry and built the multilingual site.") },
  ],
};

const clientStories: Record<ClientSlug, ClientStory | { theme: "hijama"; hero: ClientStory["hero"] }> = {
  "hijaman-cups": {
    theme: "hijama",
    hero: {
      kicker: copy("Live klantproject", "Live client project"),
      lines: [
        copy("Hijama ’N Cups", "Hijama ’N Cups"),
        copy("Van behandelvraag naar afspraak", "From treatment question to booking"),
      ],
      summary: copy(
        "Een website voor Nora’s behandelpraktijk in Amsterdam, met uitleg over behandelingen en persoonlijk contact via WhatsApp.",
        "A website for Nora’s Amsterdam practice, with treatment information and direct contact via WhatsApp.",
      ),
      meta: [
        { label: copy("Mijn rol", "My role"), value: copy("Strategie · UX/UI · ontwerp en bouw", "Strategy · UX/UI · design and build") },
      ],
      image: "/projects/hijama-2026/hero-laptops.webp",
      imageWidth: 2400,
      imageHeight: 1600,
      imageAlt: copy("Hijama ’N Cups homepage en behandelingen op twee laptops", "Hijama ’N Cups homepage and treatments shown on two laptops"),
      caption: copy("Homepage en behandelingen", "Homepage and treatments"),
      annotation: copy("", ""),
    },
  },
  "atotz-detachering": {
    theme: "atotz",
    hero: {
      kicker: copy("Live klantproject", "Live client project"),
      lines: [copy("AtotZ", "AtotZ"), copy("Acht sectoren.", "Eight sectors."), copy("Gericht contact.", "Focused enquiries.")],
      summary: copy("Voor de eerste website van AtotZ bracht ik acht sectoren samen in één ontwerp. De contactpagina heeft twee ingangen: personeel zoeken en werk zoeken.", "I designed and built AtotZ’s first website around eight sectors and two reasons to get in touch: hiring staff and looking for work."),
      meta: [
        { label: copy("Uitdaging", "Challenge"), value: copy("Een eerste website voor acht sectoren", "A first website for eight sectors") },
        { label: copy("Mijn rol", "My role"), value: copy("Strategie · copy · UX/UI · Framer · overdracht", "Strategy · copy · UX/UI · Framer · handover") },
      ],
      image: "/projects/live/atotz/contact-keuzeformulier.jpg",
      imageWidth: 1642,
      imageHeight: 1304,
      imageAlt: copy("AtotZ contactkeuze voor werkgevers en kandidaten", "AtotZ contact choice for employers and candidates"),
      caption: copy("Werkgever of kandidaat", "Employer or candidate"),
      annotation: copy("twee intenties, één ingang", "two intents, one entry point"),
    },
    workflow: {
      body: copy("Een zwevende WhatsApp-knop was een optie. Ik plaatste de links bij de sectorkaarten, zodat het vakgebied alvast in het bericht staat. Die aanpak paste binnen het budget zonder extra abonnement.", "A floating WhatsApp button was an option. I put the links on the sector cards so the message could carry the field of work. That approach fit the budget without another subscription."),
      note: copy("De sector reist mee naar WhatsApp", "The sector carries through to WhatsApp"),
      frame: { src: "/projects/live/atotz/bewijs-3-contactflow.jpg", width: 2200, height: 1485, label: copy("Sectorkaart en voorbereid bericht", "Sector card and pre-filled message") },
    },
    delivery: {
      body: copy("Op de homepage volgen de werkgebieden en de werkwijze op de introductie van het bureau. Na twee weken nazorg droeg ik het beheer over aan AtotZ. De beelden hier tonen mijn opgeleverde versie.", "The homepage introduces the agency before explaining its sectors and how it works. I handed over the site after two weeks of support. The images here show the version I delivered."),
      frame: { src: "/projects/live/atotz/bewijs-1-positionering.jpg", width: 2200, height: 1485, label: copy("De homepage bij oplevering", "The homepage at handover") },
    },
    metrics: [
      { value: "2.24K", label: copy("Google-vertoningen in drie maanden", "Google impressions over three months"), source: copy("Search Console", "Search Console") },
      { value: "18.6", label: copy("gemiddelde zoekpositie", "average search position"), source: copy("Search Console", "Search Console") },
    ],
    metricContext: copy("Search Console laat zien hoe vaak de site in Google verscheen. De klant vertelde los daarvan dat er aanvragen binnenkwamen.", "Search Console shows how often the site appeared in Google. Separately, the client reported receiving enquiries."),
    evidenceNote: copy("Klantreactie: “De aanvragen komen binnen, maar je hebt ons goed de richting van professionaliteit in geduwd met deze website.”", "Client response: “The enquiries are coming in, and this website really pushed us in the direction of professionalism.”"),
  },
  "oppas-by-chaima": {
    theme: "oppas",
    hero: {
      kicker: copy("Live klantproject", "Live client project"),
      lines: [copy("Oppas by Chaima", "Oppas by Chaima"), copy("Eerst vertrouwen.", "Trust first."), copy("Dan pas boeken.", "Then book.")],
      summary: copy("Een warme, drietalige kennismaking voor ouders die niet zomaar beschikbaarheid zoeken, maar iemand tijdelijk toelaten tot het ritme van thuis.", "A warm, trilingual introduction for parents who are not simply checking availability, but inviting someone into the rhythm of home."),
      meta: [
        { label: copy("Uitdaging", "Challenge"), value: copy("Vertrouwen bouwen vóór het eerste appje", "Build trust before the first message") },
        { label: copy("Mijn rol", "My role"), value: copy("Positionering · UX/UI · Webdesign & build", "Positioning · UX/UI · Web design & build") },
      ],
      image: "/projects/live/oppas/hero-section.jpg",
      imageWidth: 2400,
      imageHeight: 1558,
      imageAlt: copy("Herosectie van de live website van Oppas by Chaima", "Hero section of the live Oppas by Chaima website"),
      caption: copy("Herosectie · live sinds juli 2026", "Hero section · live since July 2026"),
      annotation: copy("zacht van toon, concreet in de route", "soft in tone, concrete in its journey"),
    },
    workflow: {
      body: copy("De pagina maakt het thuisritme concreet met situaties rond eten, spelen en slapen. Voor contact kunnen ouders het tarief en de stappen van kennismaking tot oppasmoment bekijken.", "The page makes home life concrete through examples from meals, play and bedtime. Before making contact, parents can see the rate and the steps from an introduction to a booking."),
      note: copy("Eerst weten wat je kunt verwachten", "Know what to expect before getting in touch"),
      frame: { src: "/projects/live/oppas/thuis-ritme-oppas-moment.jpg", width: 2400, height: 762, label: copy("Een oppasmoment in het ritme van thuis", "Childcare within the family’s routine") },
    },
    delivery: {
      body: copy("De beschikbaarheidsvraag opent een bericht met lege invulvelden. Zo ziet Chaima bij het eerste appje welke praktische informatie de ouder kan meegeven.", "The availability enquiry opens a message with blank fields. Parents can see which practical details to include when they first contact Chaima."),
      frame: { src: "/projects/live/oppas/whatsapp-oppasverzoek.png", width: 850, height: 1850, label: copy("Voorbeeld van het oppasverzoek met lege velden", "Sample childcare enquiry with blank fields") },
    },
    metrics: [
      { value: "€2K+", label: copy("boekingswaarde sinds juli 2026", "booking value since July 2026"), source: copy("Door eigenaar gerapporteerd", "Owner-reported") },
      { value: "15 / 35", label: copy("zoekklikken via de Engelse en Franse pagina’s", "search clicks via the English and French pages"), source: copy("Search Console", "Search Console") },
    ],
    metricContext: copy("Van 15 juli tot 14 oktober 2026 registreerde Search Console 35 klikken op 255 vertoningen.", "From 15 July to 14 October 2026, Search Console recorded 35 clicks from 255 impressions."),
    evidenceNote: copy("Chaima rapporteerde de boekingswaarde. De publieke audit controleerde onder meer de taalinstellingen, beeldbeschrijvingen en mobiele weergave.", "Chaima reported the booking value. The public audit checked language settings, image descriptions and the mobile layout."),
  },
};

const pick = (locale: Locale, value: LocalCopy) => value[locale];

const designDecisions = {
  "atotz-detachering": [
    {
      title: copy("Contact via formulier én WhatsApp", "A choice between form and WhatsApp"),
      body: copy("Tijdens de bouw besprak ik met de eigenaren hoe werkgevers en kandidaten contact zouden opnemen. We hielden het vertrouwde formulier voor wie liever mailt en boden WhatsApp aan voor wie direct wil berichten. De bezoeker kiest in het formulier ‘Ik zoek personeel’ of ‘Ik zoek werk’. Die keuze gaat mee in de onderwerpregel. Daardoor is de aanleiding al zichtbaar in de inbox.", "While building the site, I discussed with the owners how employers and candidates might reach out. We kept the familiar form for people who prefer email and offered WhatsApp for anyone who wants to start a chat. The form asks visitors to choose ‘I need staff’ or ‘I’m looking for work’. The choice carries through to the email subject, so AtotZ can identify the enquiry from the inbox."),
    },
    {
      title: copy("De dienstverlening stelt het bureau voor", "Introduce the agency through its services"),
      body: copy("Ik stelde een pagina over de eigenaren voor. Zij wilden om privacyredenen buiten beeld blijven. Daarom legde ik per sector uit wat AtotZ doet en gaf ik de werkwijze een eigen plek op de site.", "I proposed a page introducing the owners. They preferred to stay out of public view, so I explained what AtotZ does in each sector and gave its working process a dedicated place on the site."),
    },
  ],
  "oppas-by-chaima": [
    {
      title: copy("De eerste aanvraag krijgt vaste velden", "Give the first enquiry a clear structure"),
      body: copy("Chaima wilde vóór het gesprek weten wanneer en waar een gezin oppas nodig had en voor welke kinderen. Het WhatsApp-voorbeeld vraagt daarom om datum, tijd, plaats en het aantal kinderen met hun leeftijden.", "Before the first conversation, Chaima wanted to know when and where a family needed care and for which children. The WhatsApp example asks for the date, time, location, and the number and ages of the children."),
    },
    {
      title: copy("Een eigen ingang per taal", "A dedicated entry point for each language"),
      body: copy("Ik gaf Nederlands, Engels en Frans elk een eigen pagina met eigen taalinstellingen en zoekmetadata, zodat ouders rechtstreeks op de juiste taalversie kunnen binnenkomen.", "I gave Dutch, English and French their own pages, language settings and search metadata so parents can land directly on the version in their language."),
    },
  ],
  "hijaman-cups": [
    {
      title: copy("Een vraag uit Nora’s praktijk", "A question from Nora’s practice"),
      body: copy("Nora kreeg in haar praktijk de vraag ‘Kan ik hijama laten doen tijdens mijn menstruatie?’ Ik nam die op in de FAQ. Daarmee konden bezoekers een persoonlijke vraag in hun eigen tijd lezen vóór ze besloten om contact op te nemen voor een intake.", "People asked Nora in her practice, ‘Can I have hijama during my period?’ I included that question in the FAQ so visitors could read about a personal concern in their own time before deciding whether to get in touch for an intake."),
    },
    {
      title: copy("Contact vanuit de behandelpagina", "Contact from the treatment page"),
      body: copy("Ik plaatste de WhatsApp-route bij de uitleg over behandelingen. Zo kan iemand vanuit de pagina over de betreffende behandeling een persoonlijk gesprek met Nora beginnen.", "I placed the WhatsApp link alongside the treatment information so visitors can start a personal conversation with Nora from the page about that treatment."),
    },
  ],
} satisfies Record<ClientSlug, readonly { title: LocalCopy; body: LocalCopy }[]>;

const visualDecisions = {
  "atotz-detachering": {
    title: copy("Eén bureau, een eigen gezicht per sector", "One agency, a different face for each sector"),
    body: copy(
      "Ik herhaalde dezelfde donkerblauwe knoppen en lichte tekstvlakken op de sectorkaarten. De portretten geven elke sector een eigen gezicht. Gezichtsuitdrukkingen maken het beeld persoonlijk, terwijl de werkplek of kleding het vak herkenbaar maakt. Poppins geeft de hoofdkop gewicht. Baron Neue Black komt terug in de uitgesproken letters van het woordmerk.",
      "I repeated the same navy buttons and light text panels across the sector cards. The portraits give each sector a face. Expressions bring a personal tone, while the setting or clothing makes the work recognisable. Poppins gives the main headline weight. Baron Neue Black shapes the distinctive lettering of the wordmark.",
    ),
    src: "/projects/live/atotz/sector-cards-detail.jpg",
    alt: copy("Sectorkaarten met portretten uit verschillende werkomgevingen en terugkerende donkerblauwe knoppen", "Sector cards with portraits from different workplaces and recurring navy buttons"),
    width: 2200,
    height: 880,
  },
  "oppas-by-chaima": {
    title: copy("Het thuisritme krijgt een gezicht", "A glimpse of the routine at home"),
    body: copy(
      "De illustratie laat Chaima thuis met twee kinderen zien. Ik liet het terracotta uit de illustratie terugkomen in de contactknop, tegen een crèmekleurige achtergrond. Fraunces geeft de kop een persoonlijke toon met cursief op ‘Rustige’. Manrope houdt de praktische laag herkenbaar in tariefregels, navigatie en knoppen.",
      "The illustration shows Chaima at home with two children. I carried its terracotta into the contact button, against a cream background. Fraunces gives the headline a personal tone, with italics on ‘Rustige’ (‘Calm’). Manrope gives prices, navigation and buttons a consistent practical register.",
    ),
    src: "/projects/live/oppas/hero-section.jpg",
    alt: copy("Homepage met illustratie van Chaima en twee kinderen, een serifkop en een terracotta contactknop", "Homepage with an illustration of Chaima and two children, a serif headline and a terracotta contact button"),
    width: 2400,
    height: 1558,
  },
  "hijaman-cups": {
    title: copy("Behandelingen vergelijken in één oogopslag", "Compare treatments at a glance"),
    body: copy(
      "Ik groepeerde de behandelingen op een saliegroen vlak. Op de lichte kaarten staan foto, prijs en duur op vaste plekken. De fotografie toont de cups en materialen bij de betreffende behandeling. Chillax geeft de behandelnamen ronde lettervormen, terwijl de donkergroene knoppen de stap naar de detailpagina markeren.",
      "I grouped the treatments on a sage-green panel. Photo, price and duration occupy consistent positions on the light cards. The photos show the cups and materials used for each treatment. Chillax gives the treatment names rounded letterforms, while dark green buttons mark the route to more detail.",
    ),
    src: "/projects/hijama-2026/treatment-cards-detail.jpg",
    alt: copy("Drie behandelkaarten met fotografie, naam, prijs, duur en groene detailknoppen op een saliegroen vlak", "Three treatment cards with photo, name, price, duration and green detail buttons on a sage-green panel"),
    width: 1320,
    height: 740,
  },
} satisfies Record<ClientSlug, {
  title: LocalCopy;
  body: LocalCopy;
  src: string;
  alt: LocalCopy;
  width: number;
  height: number;
}>;

export function ClientCaseExperience({ project, locale = "nl" }: { project: EditorialCase; locale?: Locale }) {
  const nextCase = nextVisibleCase(project.slug);
  const root = useRef<HTMLElement>(null);
  const story = clientStories[project.slug as ClientSlug];
  const visual = visualDecisions[project.slug as ClientSlug];

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    return initCaseMotion(element);
  }, [project.slug]);

  if (!story) return null;

  const isHijama = story.theme === "hijama";
  const chapters = isHijama ? hijamaChapters : clientChapters[story.theme];
  const decisions = (
    <CaseDecisions
      locale={locale}
      heading={<ChapterHeading chapter={chapters[1]} number={2} locale={locale} titleId="case-decisions-title" />}
      items={designDecisions[project.slug as ClientSlug].map((item) => ({
        title: pick(locale, item.title),
        body: pick(locale, item.body),
      }))}
      system={projectVisualSystem(story.theme, locale)}
      visual={{
        title: pick(locale, visual.title),
        body: pick(locale, visual.body),
        screens: [{ src: visual.src, alt: pick(locale, visual.alt), width: visual.width, height: visual.height }],
      }}
    />
  );

  const pageStyle = {
    "--client-accent": project.accent,
  } as CSSProperties;

  return (
    <main ref={root} className={`tc-page tc-page-client tc-page-${story.theme} tc-story-page`} style={pageStyle} data-motion-project={project.slug} data-case-motion="pending">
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
        <div className="tc-nav-actions"><span>{casePosition(project.slug)} / {caseCount}</span><LanguageSwitcher locale={locale} path={`/cases/${project.slug}`} /></div>
        <CaseSectionIndex locale={locale} sections={chapters} />
      </nav>

      <header className="tc-hero" id="case-overview">
        <div className="tc-hero-copy">
          <p className="tc-hero-kicker">{pick(locale, story.hero.kicker)}</p>
          <h1>
            {story.hero.lines.map((line, index) => (
              <span className={`tc-title-line ${index > 0 ? "tc-title-small" : ""}`} key={line.nl}><span>{pick(locale, line)}</span></span>
            ))}
          </h1>
          <p className="tc-hero-summary">{pick(locale, story.hero.summary)}</p>
          <dl className="tc-hero-meta">
            {story.hero.meta.map((item) => <div key={item.label.nl}><dt>{pick(locale, item.label)}</dt><dd>{pick(locale, item.value)}</dd></div>)}
          </dl>
        </div>
        <figure className="tc-hero-media">
          <div className="cc-hero-image">
            <div className="cc-hero-art">
              <Image src={story.hero.image} alt={pick(locale, story.hero.imageAlt)}
                width={story.hero.imageWidth} height={story.hero.imageHeight}
                priority sizes="(max-width: 900px) 88vw, 44vw" />
              {!isHijama && <>
                <span className="cc-hero-annotation">{pick(locale, story.hero.annotation)}</span>
                <svg className="cc-hero-arrow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d={story.theme === "atotz" ? "M 51,34 L 43,39 M 46,39 L 43,39 L 44,36" : "M 19,73 L 17,63 M 15.5,66 L 17,63 L 19.5,65"} />
                </svg>
              </>}
            </div>
          </div>
          <figcaption>{pick(locale, story.hero.caption)}</figcaption>
        </figure>
      </header>

      {isHijama ? (
        <HijamaCaseChapters locale={locale} decisions={decisions} liveUrl={project.externalUrl} />
      ) : (
        <div className="tc-story-chapters">
          <ChapterContents chapters={chapters} locale={locale} />
          <section className="tc-story-chapter" id="case-context" aria-labelledby="case-context-heading">
            <ChapterHeading chapter={chapters[0]} number={1} locale={locale} />
            <ChapterNotes locale={locale} notes={clientBriefNotes[story.theme]} />
          </section>

          {decisions}

          <section className="tc-story-chapter" id="case-process" aria-labelledby="case-process-heading">
            <ChapterHeading chapter={chapters[2]} number={3} locale={locale} />
            <div className="tc-story-delivery">
              <div>
                <p>{pick(locale, story.workflow.body)}</p>
                <p className="tc-story-hand-note">{pick(locale, story.workflow.note)}</p>
              </div>
              <ClientChapterImage {...story.workflow.frame} locale={locale} />
            </div>
            {story.theme === "atotz" && <AtotzInboxExample locale={locale} />}
          </section>

          <section className={`tc-story-chapter${story.theme === "oppas" ? " tc-oppas-intake" : ""}`} id="case-evidence" aria-labelledby="case-evidence-heading">
            <ChapterHeading chapter={chapters[3]} number={4} locale={locale} />
            <div className="tc-story-delivery">
              <div>
                <p>{pick(locale, story.delivery.body)}</p>
                {project.externalUrl && <a className="tc-live-link" href={project.externalUrl} target="_blank" rel="noreferrer">
                  {locale === "en" ? "View the live website" : "Bekijk de live website"} <ArrowUpRight aria-hidden="true" />
                </a>}
              </div>
              <ClientChapterImage {...story.delivery.frame} locale={locale} />
            </div>
          </section>

          <section className="tc-story-chapter tc-story-outcome" id="case-outcome" aria-labelledby="case-outcome-heading">
            <ChapterHeading chapter={chapters[4]} number={5} locale={locale} />
            <p className="tc-story-chapter-lead">{pick(locale, story.metricContext)}</p>
            <dl className="tc-story-result-grid">
              {story.metrics.map(({ value, label, source }) => (
                <div key={label.nl}><dt>{pick(locale, label)}<br /><small>{pick(locale, source)}</small></dt><dd>{value}</dd></div>
              ))}
            </dl>
            <p className="tc-story-chapter-lead">{pick(locale, story.evidenceNote)}</p>
          </section>
        </div>
      )}

      <footer className="tc-footer">
        <p>{locale === "en" ? "Next case study" : "Volgende case"}</p>
        <a href={localeHref(`/cases/${nextCase.slug}`, locale)}><span>{nextCase.name}</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
