import Image from "next/image";

export type CaseStyleGuideData = {
  project: string;
  logo?: string;
  logoAlt?: string;
  displayFont: string;
  displayUse: string;
  interfaceFont: string;
  interfaceUse: string;
  colors: { name: string; value: string; ink: string; use?: string }[];
  variant: "tareeqi" | "guidance" | "ayn" | "bayn" | "hijama" | "mirqa" | "atotz" | "oppas";
};

export function CaseStyleGuide({ data, locale }: { data: CaseStyleGuideData; locale?: "nl" | "en" }) {
  const full = locale !== undefined;
  const en = locale === "en";
  const typeLabel = en ? "Typography" : "Typografie";
  const paletteLabel = en ? "Colour palette" : "Kleurenpalet";
  return (
    <div className={`tc-style-board tc-style-board-${data.variant}${full ? " tc-style-board-full" : ""}`}>
      <header className="tc-style-board-head">
        <span>{full ? (en ? "Visual system" : "Visueel systeem") : "05 / VISUAL SYSTEM"}</span>
        {data.logo
          ? <Image src={data.logo} alt={data.logoAlt ?? data.project} width={420} height={140} />
          : <b>{data.project}</b>}
      </header>

      <div className="tc-style-type" aria-label={`${data.project} · ${typeLabel}`}>
        <article>
          <strong aria-hidden="true">Aa</strong>
          <div><b>{data.displayFont}</b><span>{data.displayUse}</span></div>
        </article>
        <article>
          <strong aria-hidden="true">{data.variant === "mirqa" && full ? "20:03" : "Aa"}</strong>
          <div><b>{data.interfaceFont}</b><span>{data.interfaceUse}</span></div>
        </article>
      </div>

      <div className="tc-style-colors" aria-label={`${data.project} · ${paletteLabel}`}>
        {data.colors.map((color) => (
          <div key={color.value} style={{ background: color.value, color: color.ink }}>
            <b>{color.name}</b>{full && color.use ? <p>{color.use}</p> : null}<span>{color.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
