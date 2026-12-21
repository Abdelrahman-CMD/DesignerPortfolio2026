import type { CaseStyleGuideData } from "../components/CaseStyleGuide";

type PaletteEntry = [value: string, ink: string, nl: [name: string, use: string], en: [name: string, use: string]];

function palette(locale: "nl" | "en", entries: PaletteEntry[]) {
  return entries.map(([value, ink, nl, en]) => {
    const [name, use] = locale === "en" ? en : nl;
    return { name, value, ink, use };
  });
}

export function projectVisualSystem(variant: "atotz" | "oppas" | "hijama" | "mirqa", locale: "nl" | "en"): CaseStyleGuideData {
  const en = locale === "en";

  switch (variant) {
    case "atotz":
      return {
        variant, project: "AtotZ Detachering",
        displayFont: "Poppins",
        displaySpecimen: { fonts: [{ family: "Poppins", weight: 700 }] },
        displayUse: en ? "A heavy weight gives the short homepage heading a firm rhythm." : "Een zwaar gewicht geeft de korte hoofdkop ritme en nadruk.",
        interfaceFont: "Baron Neue Black",
        interfaceSpecimen: { src: "/projects/live/atotz/wordmark-detail.jpg", width: 320, height: 86 },
        interfaceUse: en ? "Distinctive capitals mark the wordmark." : "De uitgesproken kapitalen geven het woordmerk zijn vorm.",
        colors: palette(locale, [
          ["#1C2A3A", "#FFFFFF", ["Nachtblauw", "Sectorknoppen en zakelijke basis"], ["Navy", "Sector buttons and brand base"]],
          ["#F9FAFB", "#101828", ["Gebroken wit", "Tekstvlakken bij de portretten"], ["Off-white", "Text panels beside the portraits"]],
          ["#128C7E", "#07101A", ["Teal", "Signaalkleur in het merkpalet"], ["Teal", "Accent in the brand palette"]],
          ["#101828", "#FFFFFF", ["Donkere inkt", "Koppen en tekst op lichte vlakken"], ["Deep ink", "Headings and text on light surfaces"]],
        ]),
      };
    case "oppas":
      return {
        variant, project: "Oppas by Chaima",
        displayFont: "Fraunces",
        displaySpecimen: { fonts: [{ family: "Fraunces", weight: 500 }] },
        displayUse: en ? "Serif headings use italics to pick out words such as ‘calm’." : "Verhalende koppen met cursief op woorden als ‘Rustige’.",
        interfaceFont: "Manrope",
        interfaceSpecimen: { fonts: [{ family: "Manrope", weight: 500 }] },
        interfaceUse: en ? "Prices, navigation and availability keep a consistent voice." : "Een vaste stijl voor tarieven, navigatie en beschikbaarheid.",
        colors: palette(locale, [
          ["#FBF6EA", "#342D27", ["Warm papier", "Achtergrond voor de huiselijke illustraties"], ["Warm paper", "Background for illustrations of home life"]],
          ["#F0E2CE", "#342D27", ["Zand", "Lichte vlakken bij uitleg en details"], ["Sand", "Light panels for explanations and details"]],
          ["#C9673A", "#101010", ["Terracotta", "Verbindt illustratie en contactknop"], ["Terracotta", "Connects illustration and contact button"]],
          ["#342D27", "#FBF6EA", ["Donkerbruin", "Koppen en lopende tekst"], ["Dark brown", "Headings and body text"]],
        ]),
      };
    case "hijama":
      return {
        variant, project: "Hijama ’N Cups", logo: "/projects/hijama-2026/logo.webp",
        displayFont: "Chillax",
        displaySpecimen: { fonts: [{ family: "Chillax", weight: 600 }] },
        displayUse: en ? "Rounded letters distinguish treatment names and section headings." : "Ronde lettervormen geven behandelnamen en sectiekoppen een eigen karakter.",
        interfaceFont: "Montserrat",
        interfaceSpecimen: { fonts: [{ family: "Montserrat", weight: 600 }] },
        interfaceUse: en ? "A second sans-serif used in supporting text on the site." : "Een tweede schreefloze letter voor ondersteunende tekst op de site.",
        colors: palette(locale, [
          ["#DAE5DD", "#183320", ["Saliegroen", "Groepeert de behandelingen"], ["Sage", "Groups the treatments"]],
          ["#F7F7F2", "#183320", ["Zacht wit", "Licht vlak voor kaartinformatie"], ["Soft white", "Light surface for card information"]],
          ["#E8D5B0", "#342D27", ["Warm zand", "Accent bij vragen en contact"], ["Warm sand", "Accent for questions and contact"]],
          ["#15662D", "#FFFFFF", ["Donkergroen", "Markeert de stap naar behandeldetails"], ["Deep green", "Marks the route to treatment details"]],
        ]),
      };
    case "mirqa":
      return {
        variant, project: "MIRQA", logo: "/projects/mirqa/app-icon.png",
        displayFont: en ? "Serif headings" : "Koppen met schreef",
        displaySpecimen: { src: `/projects/mirqa/type/${locale}-heading.jpg`, width: en ? 544 : 300, height: en ? 84 : 46 },
        displayUse: en ? "Give the departure message and reading sections an editorial tone." : "Geven de vertrekboodschap en leesteksten een redactionele toon.",
        interfaceFont: en ? "Departure figures" : "Cijfers voor vertrektijd",
        interfaceSpecimen: { src: `/projects/mirqa/type/${locale}-time.jpg`, width: en ? 544 : 300, height: en ? 130 : 72 },
        interfaceUse: en ? "Large digits lead on Home. Smaller, evenly spaced figures support comparison in Plan." : "Grote cijfers leiden op Home. Kleinere, gelijkmatig gespatieerde cijfers helpen vergelijken in Plan.",
        colors: palette(locale, [
          ["#FCF9F3", "#28231D", ["Warm ivoor", "Rustige achtergrond voor schermen"], ["Warm ivory", "Quiet background for screens"]],
          ["#EAE4D5", "#28231D", ["Zand", "Vlakken voor regelbare onderdelen in Plan"], ["Sand", "Surfaces for adjustable controls in Plan"]],
          ["#B85D36", "#090503", ["Kleirood", "Vertrektijd in Plan en de herinneringsknop"], ["Clay", "Departure time in Plan and the reminder button"]],
          ["#3E3E53", "#FFFFFF", ["Nachtblauw", "Donkere basis van de vertrekkaart op Home"], ["Midnight blue", "Dark base of the departure card on Home"]],
        ]),
      };
  }
}
