import Image from "next/image";

type Specimen =
  | { fonts: readonly { family: string; weight: number }[] }
  | { src: string; width: number; height: number };

export type CaseStyleGuideData = {
  project: string;
  logo?: string;
  logoAlt?: string;
  displayFont: string;
  displayUse: string;
  displaySpecimen?: Specimen;
  interfaceFont: string;
  interfaceUse: string;
  interfaceSpecimen?: Specimen;
  colors: { name: string; value: string; ink: string; use?: string }[];
  variant: "tareeqi" | "guidance" | "ayn" | "bayn" | "hijama" | "mirqa" | "atotz" | "oppas";
};

function TypeSpecimen({ specimen }: { specimen: Specimen }) {
  if ("src" in specimen) {
    return <Image className="tc-style-specimen-image" src={specimen.src} alt="" width={specimen.width}
      height={specimen.height} sizes="(max-width: 720px) 25vw, 15vw" />;
  }

  return (
    <div className="tc-style-specimen-glyphs" data-paired={specimen.fonts.length > 1 ? "" : undefined} aria-hidden="true">
      {specimen.fonts.map(({ family, weight }) => (
        <strong key={family} title={family} style={{ fontFamily: `"${family}"`, fontWeight: weight }}>Aa</strong>
      ))}
    </div>
  );
}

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
        {[
          { name: data.displayFont, use: data.displayUse, specimen: data.displaySpecimen },
          { name: data.interfaceFont, use: data.interfaceUse, specimen: data.interfaceSpecimen },
        ].map(({ name, use, specimen }) => (
          <article key={name} className={full && !specimen ? "tc-style-type-text-only" : undefined}>
            {full ? (specimen && <TypeSpecimen specimen={specimen} />) : <strong aria-hidden="true">Aa</strong>}
            <div><b>{name}</b><span>{use}</span></div>
          </article>
        ))}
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
