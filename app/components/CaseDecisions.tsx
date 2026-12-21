import { CaseDecisionVisual, type DecisionVisual } from "./CaseDecisionVisual";
import type { Locale } from "../i18n";

export function CaseDecisions({ locale, items, visual }: {
  locale: Locale;
  visual: DecisionVisual;
  items: readonly { title: string; body: string }[];
}) {
  return (
    <section className="tc-decisions" id="case-decisions" aria-labelledby="case-decisions-title">
      <h2 id="case-decisions-title">{locale === "en" ? "Design decisions" : "Ontwerpbeslissingen"}</h2>
      <div className={`tc-decisions-grid${items.length === 2 ? " tc-decisions-grid-pair" : ""}`}>
        {items.map(({ title, body }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <CaseDecisionVisual {...visual} />
    </section>
  );
}
