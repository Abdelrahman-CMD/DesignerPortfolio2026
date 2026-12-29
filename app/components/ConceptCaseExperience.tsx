"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import { LanguageSwitcher, type Locale, localeHref } from "../i18n";
import { caseCount, casePosition, nextVisibleCase } from "../data/caseVisibility";
import { ChapterContents, ChapterHeading, ChapterNotes, type CaseChapter } from "./CaseChapters";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { CaseNavMotion } from "./CaseNavMotion";
import { CaseStyleGuide, type CaseStyleGuideData } from "./CaseStyleGuide";
import { CaseImageLink } from "./CaseImageLink";
import { initCaseMotion } from "./caseScrollStory";

export type ConceptCopy = Record<Locale, string>;
type ConceptImage = {
  src: string;
  width: number;
  height: number;
  caption: ConceptCopy;
};
type ConceptDecision = {
  title: ConceptCopy;
  body: ConceptCopy;
  note: ConceptCopy;
  image: ConceptImage;
};

export type ConceptStory = {
  slug: string;
  theme: "ayn" | "bayn" | "guidance";
  name: string;
  title: ConceptCopy;
  summary: ConceptCopy;
  status: ConceptCopy;
  role: ConceptCopy;
  hero: ConceptImage;
  chapters: readonly CaseChapter[];
  notes: readonly { title: ConceptCopy; body: ConceptCopy }[];
  research?: { body: ConceptCopy; metrics: readonly { value: string; label: ConceptCopy }[] };
  decisions: readonly ConceptDecision[];
  visual: { title: ConceptCopy; body: ConceptCopy; image: ConceptImage };
  flow: { body: ConceptCopy; images: readonly ConceptImage[] };
  responsive: { body: ConceptCopy; images: readonly ConceptImage[] };
  outcome: ConceptCopy;
};

function ConceptScreen({ image, locale }: { image: ConceptImage; locale: Locale }) {
  return (
    <figure className="tc-concept-screen">
      <CaseImageLink src={image.src} label={locale === "en" ? `Enlarge · ${image.caption.en}` : `Vergroot · ${image.caption.nl}`}>
        <Image src={image.src} alt={image.caption[locale]} width={image.width} height={image.height}
          sizes="(max-width: 900px) 88vw, 46vw" />
      </CaseImageLink>
      <figcaption>{image.caption[locale]}</figcaption>
    </figure>
  );
}

export function ConceptCaseExperience({ story, system, locale }: { story: ConceptStory; system: CaseStyleGuideData; locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const next = nextVisibleCase(story.slug);
  useLayoutEffect(() => {
    if (root.current) return initCaseMotion(root.current, { heroParallax: 0 });
  }, []);

  return (
    <main ref={root} className={`tc-page tc-page-client tc-page-${story.theme} tc-story-page tc-concept-page`}
      data-motion-project={story.slug} data-case-motion="pending">
      <a className="skip-link" href="#case-context">{locale === "en" ? "Skip to the case study" : "Ga naar de case"}</a>
      <CaseNavMotion />
      <nav className="tc-nav" aria-label={locale === "en" ? "Case navigation" : "Casenavigatie"}>
        <a className="site-mark tc-nav-mark" href={localeHref("/", locale)} aria-label={locale === "en" ? "Homepage" : "Naar de homepage"}>
          <Image className="site-mark-logo" src="/merk.svg" alt="" width={1737} height={1472} unoptimized priority draggable={false} />
          <span className="site-mark-copy">Abdelrahman</span>
        </a>
        <a href={localeHref("/#werk", locale)}><ArrowLeft aria-hidden="true" /><span className="tc-nav-terug-tekst">{locale === "en" ? "All cases" : "Alle cases"}</span></a>
        <div className="tc-nav-actions"><span>{casePosition(story.slug)} / {caseCount}</span><LanguageSwitcher locale={locale} path={`/cases/${story.slug}`} /></div>
        <CaseSectionIndex locale={locale} sections={story.chapters} />
      </nav>

      <header className="tc-hero" id="case-overview">
        <div className="tc-hero-copy">
          <p className="tc-hero-kicker">{locale === "en" ? "Independent concept" : "Zelfstandig concept"}</p>
          <h1>
            <span className="tc-title-line"><span>{story.name}</span></span>
            <span className="tc-title-line tc-title-small"><span>{story.title[locale]}</span></span>
          </h1>
          <p className="tc-hero-summary">{story.summary[locale]}</p>
          <dl className="tc-hero-meta">
            <div><dt>{locale === "en" ? "My role" : "Mijn rol"}</dt><dd>{story.role[locale]}</dd></div>
            <div><dt>Status</dt><dd>{story.status[locale]}</dd></div>
          </dl>
        </div>
        <figure className="tc-hero-media">
          <div className="cc-hero-image">
            <Image src={story.hero.src} alt={story.hero.caption[locale]} width={story.hero.width} height={story.hero.height}
              priority sizes="(max-width: 900px) 88vw, 44vw" />
          </div>
          <figcaption>{story.hero.caption[locale]}</figcaption>
        </figure>
      </header>

      <div className="tc-story-chapters">
        <ChapterContents chapters={story.chapters} locale={locale} />
        <section className="tc-story-chapter" id="case-context" aria-labelledby="case-context-heading">
          <ChapterHeading chapter={story.chapters[0]} number={1} locale={locale} />
          <ChapterNotes notes={story.notes} locale={locale} />
          {story.research && <div className="tc-concept-research">
            <p className="tc-story-chapter-lead">{story.research.body[locale]}</p>
            <dl className="tc-story-result-grid">
              {story.research.metrics.map(({ value, label }) => <div key={value}><dt>{label[locale]}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>}
        </section>

        <section className="tc-story-chapter" id="case-decisions" aria-labelledby="case-decisions-heading">
          <ChapterHeading chapter={story.chapters[1]} number={2} locale={locale} />
          <div className="tc-concept-decisions">
            {story.decisions.map((decision) => (
              <article className="tc-story-delivery" key={decision.title.nl}>
                <div>
                  <h3>{decision.title[locale]}</h3>
                  <p>{decision.body[locale]}</p>
                  <p className="tc-story-hand-note">{decision.note[locale]}</p>
                </div>
                <ConceptScreen image={decision.image} locale={locale} />
              </article>
            ))}
          </div>
          <article className="tc-story-delivery tc-concept-visual">
            <div><h3>{story.visual.title[locale]}</h3><p>{story.visual.body[locale]}</p></div>
            <ConceptScreen image={story.visual.image} locale={locale} />
          </article>
          <CaseStyleGuide data={system} locale={locale} />
        </section>

        <section className="tc-story-chapter" id="case-process" aria-labelledby="case-process-heading">
          <ChapterHeading chapter={story.chapters[2]} number={3} locale={locale} />
          <p className="tc-story-chapter-lead">{story.flow.body[locale]}</p>
          <div className="tc-concept-screen-grid">
            {story.flow.images.map((image) => <ConceptScreen key={image.src} image={image} locale={locale} />)}
          </div>
        </section>

        <section className="tc-story-chapter" id="case-evidence" aria-labelledby="case-evidence-heading">
          <ChapterHeading chapter={story.chapters[3]} number={4} locale={locale} />
          <p className="tc-story-chapter-lead">{story.responsive.body[locale]}</p>
          <div className="tc-concept-screen-grid" data-responsive="">
            {story.responsive.images.map((image) => <ConceptScreen key={image.src} image={image} locale={locale} />)}
          </div>
        </section>

        <section className="tc-story-chapter tc-story-outcome" id="case-outcome" aria-labelledby="case-outcome-heading">
          <ChapterHeading chapter={story.chapters[4]} number={5} locale={locale} />
          <p className="tc-story-chapter-lead">{story.outcome[locale]}</p>
        </section>
      </div>
      <footer className="tc-footer">
        <p>{locale === "en" ? "Next case" : "Volgende case"}</p>
        <a href={localeHref(`/cases/${next.slug}`, locale)}><span>{next.name}</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
