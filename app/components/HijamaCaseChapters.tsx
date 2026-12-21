import Image from "next/image";
import type { ReactNode } from "react";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import type { Locale } from "../i18n";
import { ChapterContents, ChapterHeading, ChapterNotes, type CaseChapter } from "./CaseChapters";
import { HijamaHomepageProcess } from "./HijamaHomepageProcess";

export const hijamaChapters = [
  { id: "case-context", nl: "De opdracht", en: "The brief", title: { nl: "Een behandelvraag vóór een afspraak", en: "A treatment question before booking" } },
  { id: "case-decisions", nl: "Ontwerpkeuzes", en: "Design decisions", title: { nl: "Persoonlijke vragen krijgen vroeg een plek", en: "Make room for personal questions early" } },
  { id: "case-process", nl: "Iteraties", en: "Iterations", title: { nl: "Van drie schetsen naar één homepage", en: "From three sketches to one homepage" } },
  { id: "case-evidence", nl: "De opgeleverde site", en: "The delivered site", title: { nl: "Van behandelinfo naar persoonlijk contact", en: "From treatment information to personal contact" } },
  { id: "case-outcome", nl: "Resultaat", en: "Results", title: { nl: "Hoe bezoekers de site vonden", en: "How visitors found the site" } },
] as const satisfies readonly CaseChapter[];

const briefNotes = [
  {
    title: { nl: "Waar het begon", en: "Where it started" },
    body: { nl: "Nora’s praktijk was bekend via mond-tot-mondreclame. Op de site moest een nieuwe bezoeker vóór het eerste contact kunnen lezen wat een behandeling inhield.", en: "Nora’s practice was known through word of mouth. A new visitor needed to understand what a treatment involved before getting in touch." },
  },
  {
    title: { nl: "Wat de site nodig had", en: "What the site needed" },
    body: { nl: "Een duidelijke volgorde voor behandelinformatie, terugkerende vragen en het eerste gesprek met Nora.", en: "A clear order for treatment information, recurring questions and the first conversation with Nora." },
  },
  {
    title: { nl: "Mijn bijdrage", en: "My contribution" },
    body: { nl: "Ik werkte de positionering en inhoud uit, ontwierp de responsive pagina’s in Figma en bouwde de site in Framer. Ik leverde dertien pagina’s op.", en: "I developed the positioning and content, designed the responsive pages in Figma and built the site in Framer. The delivery covered thirteen pages." },
  },
];

export function HijamaCaseChapters({ locale, decisions, liveUrl }: {
  locale: Locale;
  decisions: ReactNode;
  liveUrl?: string;
}) {
  const en = locale === "en";
  const metrics = [
    { value: "252", detail: en ? "organic clicks from 13K impressions" : "organische klikken uit 13K vertoningen" },
    { value: en ? "8.4" : "8,4", detail: en ? "average position for the hijama and menstruation query" : "gemiddelde positie voor de zoekvraag over hijama en menstruatie" },
    { value: "2m56", detail: en ? "average visit duration" : "gemiddelde bezoektijd" },
    { value: "85%", detail: en ? "mobile visitors (44 of 52)" : "mobiele bezoekers (44 van 52)" },
  ];

  return (
    <div className="tc-story-chapters">
      <ChapterContents chapters={hijamaChapters} locale={locale} />
      <section id="case-context" className="tc-story-chapter" aria-labelledby="case-context-heading">
        <ChapterHeading chapter={hijamaChapters[0]} number={1} locale={locale} />
        <ChapterNotes notes={briefNotes} locale={locale} />
      </section>

      {decisions}

      <section id="case-process" className="tc-story-chapter" aria-labelledby="hijama-homepage-process-title">
        <div id="hijama-homepage-process">
          <ChapterHeading chapter={hijamaChapters[2]} number={3} locale={locale} titleId="hijama-homepage-process-title" />
          <HijamaHomepageProcess locale={locale} />
        </div>
      </section>

      <section id="case-evidence" className="tc-story-chapter" aria-labelledby="case-evidence-heading">
        <ChapterHeading chapter={hijamaChapters[3]} number={4} locale={locale} />
        <div className="tc-story-delivery">
          <div>
            <p>{en
              ? "On the treatment pages, preparation, what to expect and aftercare sit together. The FAQ gives recurring questions their own address, so it can also serve as an entry point from search."
              : "Op de behandelpagina’s staan voorbereiding, verloop en nazorg bij elkaar. De FAQ geeft terugkerende vragen een eigen pagina, die ook rechtstreeks via Google te vinden is."}</p>
            {liveUrl && <a className="tc-live-link" href={liveUrl} target="_blank" rel="noreferrer">
              {en ? "View the live website" : "Bekijk de live website"} <ArrowUpRight aria-hidden="true" />
            </a>}
          </div>
          <figure>
            <a className="tc-hijama-process-image" href="/projects/hijama-2026/faq-questions.jpg" target="_blank" rel="noreferrer"
              aria-label={en ? "Open the full FAQ screenshot" : "Bekijk de volledige FAQ-screenshot"}>
              <Image src="/projects/hijama-2026/faq-questions.jpg" alt="" width={1440} height={1340} sizes="(max-width: 720px) 90vw, 46vw" />
            </a>
            <figcaption className="tc-story-hand-note">{en ? "A page of its own for recurring questions" : "Een eigen pagina voor terugkerende vragen"}</figcaption>
          </figure>
        </div>
      </section>

      <section id="case-outcome" className="tc-story-chapter tc-story-outcome" aria-labelledby="case-outcome-heading">
        <ChapterHeading chapter={hijamaChapters[4]} number={5} locale={locale} />
        <p className="tc-story-chapter-lead">{en
          ? "The FAQ was the most visible page in search after the homepage. The figures describe reach and site use. Bookings via WhatsApp were not tracked."
          : "De FAQ was na de homepage de best gevonden pagina. De cijfers gaan over bereik en sitegebruik. Afspraken via WhatsApp werden niet gemeten."}</p>
        <dl className="tc-story-result-grid">
          {metrics.map(({ value, detail }) => <div key={value}><dt>{detail}</dt><dd>{value}</dd></div>)}
        </dl>
        <small>{en
          ? "Sources: Google Search Console, 15 June 2025 to 14 October 2026. Site analytics, 10 August to 9 September 2026."
          : "Bronnen: Google Search Console, 15 juni 2025 tot 14 oktober 2026. Site-analytics, 10 augustus tot 9 september 2026."}</small>
      </section>
    </div>
  );
}
