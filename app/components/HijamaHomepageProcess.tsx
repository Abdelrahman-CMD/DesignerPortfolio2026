import Image from "next/image";
import type { Locale } from "../i18n";

const base = "/projects/hijama-2026";
const sketches = [
  {
    src: `${base}/process/sketch-1.jpg`, width: 871, height: 4096,
    title: { nl: "Behandeling voor behandeling", en: "Treatment by treatment" },
    description: {
      nl: "Afwisselende beeld-tekstblokken, met tarieven en een afspraakformulier daaronder.",
      en: "Alternating image and text blocks, followed by prices and a booking form.",
    },
  },
  {
    src: `${base}/process/sketch-2.jpg`, width: 700, height: 4096,
    title: { nl: "Een pad langs het aanbod", en: "A path through the offering" },
    description: {
      nl: "Een route verbindt drie behandelblokken. Verderop staan kaarten en een cluster met ervaringen.",
      en: "A path joins three treatment blocks. Cards and a cluster of reviews sit further down.",
    },
  },
  {
    src: `${base}/process/sketch-3.jpg`, width: 700, height: 2810,
    title: { nl: "Ervaringen en vragen op de homepage", en: "Reviews and questions on the homepage" },
    description: {
      nl: "Beeld en uitleg wisselen elkaar af, met een reviewcarrousel en uitklapbare vragen lager op de pagina.",
      en: "Images and explanations alternate, with a review carousel and expandable questions lower down.",
    },
  },
];

const comparison = [
  {
    src: `${base}/process/home-wireframe.jpg`, width: 1512, height: 7065,
    title: { nl: "Wireframe na feedback", en: "Wireframe after feedback" },
    description: {
      nl: "Losse behandelblokken, een aparte tariefsectie en een afspraakformulier.",
      en: "Individual treatment blocks, a separate pricing section and a booking form.",
    },
  },
  {
    src: `${base}/home-tablet.webp`, width: 1024, height: 5685,
    title: { nl: "Opgeleverde homepage", en: "Delivered homepage" },
    description: {
      nl: "Prijs en duur staan op de behandelkaart. De afspraakknop opent WhatsApp.",
      en: "Price and duration sit on each treatment card. The booking button opens WhatsApp.",
    },
  },
];

export function HijamaHomepageProcess({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const openLabel = en ? "Open full image" : "Bekijk volledig beeld";

  return (
    <section className="tc-hijama-process" id="hijama-homepage-process" aria-labelledby="hijama-homepage-process-title">
      <header>
        <h2 id="hijama-homepage-process-title">{en ? "From three homepage sketches to one wireframe" : "Van drie homepageschetsen naar één wireframe"}</h2>
        <p>{en
          ? "I shared three homepage directions with Nora. In the next Figma handoff, I explain that I combined the sections she found interesting into one wireframe. That version puts treatments, prices, reviews, booking and questions in one page flow."
          : "Ik legde Nora drie richtingen voor de homepage voor. In de volgende Figma-presentatie beschrijf ik hoe ik de secties die haar aanspraken samenbracht in één wireframe. Daarin volgen behandelingen, tarieven, ervaringen, een afspraak en vragen elkaar op één pagina."}</p>
      </header>

      <div className="tc-hijama-process-sketches">
        {sketches.map(({ src, width, height, title, description }) => (
          <figure key={src}>
            <a className="tc-hijama-process-image" href={src} target="_blank" rel="noreferrer" aria-label={`${openLabel}: ${title[locale]}`}>
              <Image src={src} width={width} height={height} alt="" sizes="(max-width: 720px) 25vw, 320px" />
            </a>
            <figcaption>
              <h3>{title[locale]}</h3>
              <p>{description[locale]}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="tc-hijama-process-comparison">
        {comparison.map(({ src, width, height, title, description }) => (
          <figure key={src}>
            <a className="tc-hijama-process-image" href={src} target="_blank" rel="noreferrer" aria-label={`${openLabel}: ${title[locale]}`}>
              <Image src={src} width={width} height={height} alt="" sizes="(max-width: 720px) 44vw, 42vw" />
            </a>
            <figcaption>
              <h3>{title[locale]}</h3>
              <p>{description[locale]}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="tc-hijama-process-note">{en
        ? "These are differences between the wireframe and the live site. The Figma handoff links Nora’s feedback to the decision to combine the sketches."
        : "Dit zijn verschillen tussen het wireframe en de live site. De Figma-toelichting koppelt Nora’s feedback aan het samenvoegen van de schetsen."}</p>
    </section>
  );
}
