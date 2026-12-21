import type { Locale } from "../i18n";
import type { CaseSection } from "./CaseSectionIndex";

type LocalText = Record<Locale, string>;
export type CaseChapter = CaseSection & { title: LocalText };

export function ChapterContents({ chapters, locale }: { chapters: readonly CaseChapter[]; locale: Locale }) {
  return (
    <nav className="tc-story-contents" aria-labelledby="case-contents-title">
      <h2 id="case-contents-title">{locale === "en" ? "In this case study" : "In deze case"}</h2>
      <ol>
        {chapters.map((chapter, index) => (
          <li key={chapter.id}><a href={`#${chapter.id}`}><span aria-hidden="true">0{index + 1}</span> {chapter[locale]}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export function ChapterHeading({ chapter, number, locale, titleId }: {
  chapter: CaseChapter;
  number: number;
  locale: Locale;
  titleId?: string;
}) {
  return (
    <header className="tc-story-chapter-heading">
      <p><span aria-hidden="true">0{number} / </span>{chapter[locale]}</p>
      <h2 id={titleId ?? `${chapter.id}-heading`}>{chapter.title[locale]}</h2>
    </header>
  );
}

export function ChapterNotes({ notes, locale }: {
  notes: readonly { title: LocalText; body: LocalText }[];
  locale: Locale;
}) {
  return (
    <div className="tc-story-brief-notes">
      {notes.map(({ title, body }) => (
        <div className="tc-story-post-it" key={title.nl}>
          <h3>{title[locale]}</h3>
          <p>{body[locale]}</p>
        </div>
      ))}
    </div>
  );
}
