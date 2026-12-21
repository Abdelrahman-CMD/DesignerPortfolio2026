import Image from "next/image";

type DecisionScreen = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type DecisionVisual = {
  title: string;
  body: string;
  screens: readonly DecisionScreen[];
};

export function CaseDecisionVisual({ title, body, screens }: DecisionVisual) {
  return (
    <article className="tc-decision-visual" id="case-visual-decision">
      <div className="tc-decision-visual-copy">
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
      <div className="tc-decision-screens" data-paired={screens.length === 2 ? "" : undefined}>
        {screens.map(({ src, alt, width, height }) => (
          <Image key={src} src={src} alt={alt} width={width} height={height}
            sizes={screens.length === 2 ? "(max-width: 760px) 42vw, 220px" : "(max-width: 760px) 92vw, 58vw"} />
        ))}
      </div>
    </article>
  );
}
