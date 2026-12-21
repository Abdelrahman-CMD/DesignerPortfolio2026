"use client";

import Image from "next/image";
import { caseCount, casePosition, nextVisibleCase } from "../data/caseVisibility";
import { CSSProperties, useLayoutEffect, useRef } from "react";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import type { EditorialCase } from "../data/caseContent";
import { LanguageSwitcher, Locale, localeHref } from "../i18n";
import { HijamaHomepageProcess } from "./HijamaHomepageProcess";
import { CaseDecisions } from "./CaseDecisions";
import { projectVisualSystem } from "../data/visualSystems";
import { CaseSectionIndex } from "./CaseSectionIndex";
import { initCaseMotion } from "./caseScrollStory";

import { CaseNavMotion } from "./CaseNavMotion";
type LocalCopy = { nl: string; en: string };
type ClientSlug = "hijaman-cups" | "atotz-detachering" | "oppas-by-chaima";

type ClientStory = {
  theme: "hijama" | "atotz" | "oppas";
  hero: {
    kicker: LocalCopy;
    lines: readonly LocalCopy[];
    summary: LocalCopy;
    meta: readonly { label: LocalCopy; value: LocalCopy }[];
    image: string;
    imageAlt: LocalCopy;
    caption: LocalCopy;
    annotation: LocalCopy;
  };
  snapshot: readonly { label: LocalCopy; value: LocalCopy }[];
  cards: readonly {
    number: string;
    eyebrow: LocalCopy;
    title: LocalCopy;
    body: LocalCopy;
    note: LocalCopy;
    tone: string;
    image?: string;
    imageAlt?: LocalCopy;
    annotation?: LocalCopy;
    tags?: readonly LocalCopy[];
    metrics?: boolean;
  }[];
  metrics: readonly { value: string; label: LocalCopy; source: LocalCopy }[];
  metricContext: LocalCopy;
  proof: {
    kicker: LocalCopy;
    title: LocalCopy;
    intro: LocalCopy;
    frames: readonly { src: string; alt: LocalCopy; caption: LocalCopy }[];
  };
  contribution: {
    title: LocalCopy;
    paragraphs: readonly LocalCopy[];
    evidenceNote: LocalCopy;
  };
};

const copy = (nl: string, en: string): LocalCopy => ({ nl, en });

const clientStories: Record<ClientSlug, ClientStory> = {
  "hijaman-cups": {
    theme: "hijama",
    hero: {
      kicker: copy("Live klantproject", "Live client project"),
      lines: [
        copy("Hijama ’N Cups", "Hijama ’N Cups"),
        copy("Van mond-tot-mond.", "From word of mouth."),
        copy("Naar vindbaar vertrouwen.", "To discoverable trust."),
      ],
      summary: copy(
        "Een vertrouwde behandelpraktijk vertaald naar een rustige, vindbare website. Dertien gerichte pagina’s helpen bezoekers eerst begrijpen, dan vergelijken en pas daarna persoonlijk contact leggen.",
        "A trusted treatment practice translated into a calm, discoverable website. Thirteen focused pages help people understand, compare and only then start a personal conversation.",
      ),
      meta: [
        { label: copy("Uitdaging", "Challenge"), value: copy("Offline vertrouwen digitaal voelbaar maken", "Make offline trust tangible online") },
        { label: copy("Mijn rol", "My role"), value: copy("Strategie · UX/UI · Figma · Framer", "Strategy · UX/UI · Figma · Framer") },
        { label: copy("Bewijs", "Evidence"), value: copy("252 organische klikken uit 13K vertoningen · 16 maanden", "252 organic clicks from 13K impressions · 16 months") },
      ],
      image: "/projects/hijama-2026/hero-laptops.webp",
      imageAlt: copy("Hijama ’N Cups homepage en behandelingen op twee laptops", "Hijama ’N Cups homepage and treatments shown on two laptops"),
      caption: copy("Live website / publieke bewijslaag", "Live website / public evidence layer"),
      annotation: copy("live, gemeten en nog steeds persoonlijk ↘", "live, measured and still personal ↘"),
    },
    snapshot: [
      { label: copy("Probleem", "Problem"), value: copy("Nieuwe bezoekers hadden uitleg en vertrouwen nodig vóórdat zij een behandeling durfden bespreken.", "New visitors needed clarity and reassurance before feeling ready to discuss a treatment.") },
      { label: copy("Oplossing", "Solution"), value: copy("Dertien gerichte pagina’s verbinden behandelingen, Nora’s expertise, FAQ en persoonlijk WhatsApp-contact.", "Thirteen focused pages connect treatments, Nora’s expertise, FAQs and personal WhatsApp contact.") },
      { label: copy("Resultaat", "Outcome"), value: copy("252 organische klikken uit 13K vertoningen in 16 maanden, gemeten tot oktober 2026; recent gemiddeld 2m56 per bezoek.", "252 organic clicks from 13K impressions over 16 months, measured to October 2026; recent visits averaged 2m56.") },
    ],
    cards: [
      {
        number: "01",
        eyebrow: copy("De eerste behandelvraag", "The first treatment question"),
        title: copy("De FAQ is ook een ingang vanuit Google", "The FAQ is also an entry point from Google"),
        body: copy("Ik gaf vragen over behandelingen een eigen plek. De FAQ was bedoeld voor bezoekers die eerst uitleg zoeken en blijkt na de homepage de best gevonden pagina. Daarna kan de bezoeker een behandeling bekijken of Nora een vraag stellen.", "I gave treatment questions a dedicated page. The FAQ was designed for visitors looking for an explanation and became the most visible page in search after the homepage. Visitors can then review a treatment or ask Nora a question."),
        note: copy("Search Console laat zien dat bezoekers de FAQ via Google kunnen vinden.", "Search Console shows that people can find the FAQ through Google."),
        tone: "hijama-ivory",
        image: "/projects/hijama-2026/faq-questions.jpg",
        imageAlt: copy("Veelgestelde behandelvragen op de website van Hijama ’N Cups", "Frequently asked treatment questions on the Hijama ’N Cups website"),
      },
      {
        number: "02",
        eyebrow: copy("De informatiearchitectuur", "The information architecture"),
        title: copy("Prijs, voorbereiding en nazorg per behandeling", "Price, preparation and aftercare for each treatment"),
        body: copy("Prijs, duur, aanpak, voorbereiding en nazorg staan per behandeling bij elkaar. De bezoeker hoeft geen vaktaal te kennen en kan vanuit een concrete behoefte rustig door naar een passende behandeling.", "Price, duration, approach, preparation and aftercare sit together for each treatment. Visitors do not need specialist language and can move calmly from a need to a suitable option."),
        note: copy("De navigatie volgt de vraag van de bezoeker, niet de structuur van de praktijk.", "The navigation follows the visitor’s question, not the practice’s organisation chart."),
        tone: "hijama-mint",
        image: "/projects/hijama-2026/tablets.webp",
        imageAlt: copy("Behandelingen en veelgestelde vragen van Hijama ’N Cups op tablets", "Hijama ’N Cups treatments and FAQs on tablets"),
        tags: [copy("13 crawlbare pagina’s", "13 crawlable pages"), copy("Unieke metadata", "Unique metadata"), copy("Eén H1 per pagina", "One H1 per page")],
      },
      {
        number: "03",
        eyebrow: copy("De conversiekeuze", "The conversion decision"),
        title: copy("Van behandelpagina naar WhatsApp", "From treatment page to WhatsApp"),
        body: copy("WhatsApp blijft bewust de persoonlijke brug tussen oriëntatie en afspraak. Die route is op alle dertien gecrawlde pagina’s bereikbaar, zodat een bezoeker vanuit iedere behandeling context kan meenemen.", "WhatsApp deliberately remains the personal bridge between orientation and booking. The route is available across all thirteen crawled pages, so visitors can carry treatment context into the conversation."),
        note: copy("Eén herkenbare handeling verbindt begrijpen, vertrouwen en contact.", "One familiar action connects understanding, trust and contact."),
        tone: "hijama-leaf",
        image: "/projects/hijama-2026/phones.webp",
        imageAlt: copy("Hijama ’N Cups behandelingen en contactroutes op smartphones", "Hijama ’N Cups treatment and contact routes on smartphones"),
        annotation: copy("persoonlijk contact bleef het eindpunt ↗", "personal contact remained the destination ↗"),
      },
      {
        number: "04",
        eyebrow: copy("De gemeten bewijslaag", "The measured evidence layer"),
        title: copy("De FAQ wordt ook via Google gevonden", "People also find the FAQ through Google"),
        body: copy("De FAQ moest twijfel wegnemen bij iemand die net is doorverwezen. Na zestien maanden is het na de homepage de best gevonden pagina, en op de vraag of hijama kan tijdens de menstruatie staat de site gemiddeld op positie 8,4.", "The FAQ was there to take away doubt for someone who had just been referred. Sixteen months on it is the best-found page after the homepage, and on the question of whether hijama is possible during menstruation the site sits at an average position of 8.4."),
        note: copy("Geen toegeschreven boekingen zonder CTA-tracking. Wel controleerbaar bewijs van bereik en gebruik.", "No attributed bookings without CTA tracking, but there is verifiable evidence of reach and use."),
        tone: "hijama-deep",
        metrics: true,
      },
    ],
    metrics: [
      { value: "8.4", label: copy("gemiddelde positie op een behandelvraag", "average position on a treatment question"), source: copy("Search Console", "Search Console") },
      { value: "252", label: copy("organische klikken · 16 maanden", "organic clicks · 16 months"), source: copy("Search Console", "Search Console") },
      { value: "2m56", label: copy("gemiddelde bezoektijd · recente 30 dagen", "average visit · recent 30 days"), source: copy("Site-analytics", "Site analytics") },
      { value: "85%", label: copy("mobiele bezoekers · 44 van 52", "mobile visitors · 44 of 52"), source: copy("Site-analytics", "Site analytics") },
    ],
    metricContext: copy("52 unieke bezoekers genereerden recent 145 paginaweergaven: 2,8 per bezoeker, met Diensten, Over Nora, Wet Cupping en FAQ bij de meest bekeken routes. Zoekcijfers uit Search Console, gemeten van 15 juni 2025 tot 14 oktober 2026: de site wordt gevonden op “hijama amsterdam” en niet op “cupping amsterdam”, waar ook fysiotherapeuten en wellnesscentra op mikken.", "52 unique visitors recently generated 145 pageviews: 2.8 per visitor, with Services, About Nora, Wet Cupping and FAQs among the most-viewed routes. Search figures from Search Console, measured 15 June 2025 to 14 October 2026: the site is found on “hijama amsterdam” and not on “cupping amsterdam”, a term physiotherapists and wellness centres target too."),
    proof: {
      kicker: copy("Live ervaring / responsive gebouwd", "Live experience / built responsively"),
      title: copy("Eerst begrijpen. Dan vertrouwen. Dan contact.", "Understand first. Build trust. Then connect."),
      intro: copy("De belangrijkste routes blijven op desktop, tablet en mobiel één rustig verhaal. De beeldselectie toont zowel de schaal van het systeem als de persoonlijke details.", "The key routes remain one calm story across desktop, tablet and mobile. The selected frames show both the scale of the system and its personal details."),
      frames: [
        { src: "/projects/hijama-2026/hero-laptops.webp", alt: copy("Hijama ’N Cups op twee laptops", "Hijama ’N Cups on two laptops"), caption: copy("Homepage + behandeling", "Homepage + treatment") },
        { src: "/projects/hijama-2026/home-mobile.webp", alt: copy("Lange mobiele homepage van Hijama ’N Cups", "Long mobile homepage of Hijama ’N Cups"), caption: copy("Mobiele beslisroute", "Mobile decision journey") },
        { src: "/projects/hijama-2026/services-tablet.webp", alt: copy("Behandelingenoverzicht op tablet", "Treatment overview on tablet"), caption: copy("Behandelingen vergelijken", "Comparing treatments") },
        { src: "/projects/hijama-2026/faq-mobile.webp", alt: copy("Veelgestelde vragen op mobiel", "Frequently asked questions on mobile"), caption: copy("Twijfel wegnemen", "Reducing uncertainty") },
      ],
    },
    contribution: {
      title: copy("Een website voor uitleg, vindbaarheid en persoonlijk contact", "A site for treatment information, search and personal contact"),
      paragraphs: [
        copy("Ik bracht positionering, content, informatiearchitectuur en responsive interface samen in Figma en bouwde de uiteindelijke website in Framer.", "I combined positioning, content, information architecture and responsive interface design in Figma, then built the final website in Framer."),
        copy("De resultaten tonen organisch bereik en inhoudelijk gebruik. Ze schrijven bewust geen afspraken of omzet toe zolang WhatsApp-conversies niet worden gemeten.", "The results demonstrate organic reach and content use. They deliberately do not attribute appointments or revenue while WhatsApp conversions remain untracked."),
      ],
      evidenceNote: copy("Bronnen: publieke audit 8–9 september 2026, Google Search Console over 16 maanden en site-analytics van 10 augustus–9 september 2026.", "Sources: public audit on 8–9 September 2026, Google Search Console across 16 months and site analytics from 10 August–9 September 2026."),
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
        { label: copy("Bewijs", "Evidence"), value: copy("2,24K vertoningen · positie 18,6", "2.24K impressions · position 18.6") },
          { label: copy("Doorlooptijd", "Timeline"), value: copy("Oktober 2025 · één week · vast budget", "October 2025 · one week · fixed budget") },
      ],
      image: "/projects/live/atotz/contact-keuzeformulier.jpg",
      imageAlt: copy("AtotZ contactkeuze voor werkgevers en kandidaten", "AtotZ contact choice for employers and candidates"),
      caption: copy("Werkgever of kandidaat", "Employer or candidate"),
      annotation: copy("twee intenties, één ingang ↘", "two intents, one entry point ↘"),
    },
    snapshot: [
      { label: copy("Probleem", "Problem"), value: copy("AtotZ kreeg werk via het eigen netwerk. Een nieuwe bezoeker moest online kunnen zien of het bureau bij zijn vraag paste.", "AtotZ found work through its network. A first-time visitor needed to see online whether the agency could help.") },
      { label: copy("Oplossing", "Solution"), value: copy("Sectorkaarten geven overzicht. Bij contact kiest iemand tussen personeel zoeken en werk zoeken.", "Sector cards show what AtotZ covers. When people get in touch, they choose between hiring staff and looking for work.") },
      { label: copy("Resultaat", "Outcome"), value: copy("2,24K vertoningen, gemiddelde positie 18,6. De eigenaren melden dat de aanvragen binnenkwamen.", "2.24K impressions, average position 18.6. The owners reported that enquiries started coming in.") },
    ],
    cards: [
      {
        number: "01", eyebrow: copy("De contactkeuze", "The contact choice"),
        title: copy("Personeel zoeken of werk zoeken?", "Hiring staff or looking for work?"),
        body: copy("De contactpagina begint met ‘Ik zoek personeel’ en ‘Ik zoek werk’. In de formulierroute bepaalt die keuze de onderwerpregel van de mail die AtotZ ontvangt.", "The contact page opens with ‘I need staff’ and ‘I’m looking for work’. For people using the form, that choice sets the subject line in the email AtotZ receives."),
        note: copy("AtotZ ziet de aanleiding vóór het bericht wordt geopend.", "AtotZ can see what the enquiry is about before opening the message."),
        tone: "atotz-steel", image: "/projects/live/atotz/contact-keuzeformulier.jpg",
        imageAlt: copy("AtotZ contactformulier met keuze tussen Ik zoek personeel en Ik zoek werk", "AtotZ contact form with a choice between I need staff and I am looking for work"),
        tags: [copy("Werkgevers + kandidaten", "Employers + candidates"), copy("8 sectoren", "8 sectors"), copy("Formulier + WhatsApp", "Form + WhatsApp")],
      },
      {
        number: "02", eyebrow: copy("De sectorkaarten", "The sector cards"),
        title: copy("Elke sector krijgt een eigen ingang", "A clear entry point for each sector"),
        body: copy("Ik schreef per sector een korte uitleg. De bouwkaart benoemt bijvoorbeeld de sector en biedt daar een directe link naar WhatsApp.", "I wrote a short description for each sector. The construction card, for example, names the sector and provides a direct link to WhatsApp."),
        note: copy("Met één kaartontwerp kon ik alle acht sectoren op dezelfde pagina presenteren.", "One card design gave all eight sectors a place on the same page."),
        tone: "atotz-teal", image: "/projects/live/atotz/bewijs-2-sectorroutes.jpg",
        imageAlt: copy("AtotZ sectorroutesframe met meerdere sectorkaarten", "AtotZ sector routes frame with multiple sector cards"),
      },
      {
        number: "03", eyebrow: copy("Het eerste bericht", "The first message"),
        title: copy("De vraag gaat mee naar WhatsApp", "The enquiry carries through to WhatsApp"),
        body: copy("Ik zette een WhatsApp-link bij elke sectorkaart. Die opent een bericht waarin de sector al staat. Via de contactkeuze kan de bezoeker ook aangeven of die personeel of werk zoekt.", "I added a WhatsApp link to each sector card that opens a message with the sector already filled in. The contact section also lets visitors indicate whether they are hiring or looking for work."),
        note: copy("De klant overwoog een zwevende WhatsApp-knop. Ik koos voor links bij de sectorkaarten: die gaven de sector mee en pasten binnen het budget zonder extra abonnement.", "The client considered a floating WhatsApp button. I used links on the sector cards so each message carried the sector, within budget and without an extra subscription."),
        tone: "atotz-navy", image: "/projects/live/atotz/bewijs-3-contactflow.jpg",
        imageAlt: copy("AtotZ contactflow van sectorherkenning naar voorbereid WhatsApp-bericht", "AtotZ contact flow from sector recognition to prepared WhatsApp message"),
        annotation: copy("context reist mee tot in het gesprek ↗", "context travels into the conversation ↗"),
      },
      {
        number: "04", eyebrow: copy("De eerste versie", "The first release"),
        title: copy("De site ging binnen één week live", "The site went live within one week"),
        body: copy("De kern moest bij oplevering werken: begrijpen wat AtotZ doet, je sector herkennen en contact opnemen. Ik schreef de teksten, maakte het ontwerp en bouwde de site in Framer.", "The first release had to cover three things: understand what AtotZ does, recognise your sector and get in touch. I wrote the copy, designed the pages and built the site in Framer."),
        note: copy("Op de homepage staat die route meteen in beeld.", "The homepage puts that route up front."),
        tone: "atotz-paper", image: "/projects/live/atotz/bewijs-1-positionering.jpg",
        imageAlt: copy("AtotZ positioneringsframe met hero, navigatie en directe contactroute", "AtotZ positioning frame with hero, navigation and direct contact route"),
      },
    ],
    metrics: [
      { value: "2.24K", label: copy("Google-vertoningen · drie maanden", "Google impressions · three months"), source: copy("Search Console", "Search Console") },
      { value: "18.6", label: copy("gemiddelde zoekpositie", "average search position"), source: copy("Search Console", "Search Console") },
      { value: "1 week", label: copy("van vraag naar live MVP", "from ask to live MVP"), source: copy("Projectscope", "Project scope") },
      { value: "2 weken", label: copy("nazorg vóór overdracht", "aftercare before handover"), source: copy("Samenwerking", "Collaboration") },
    ],
    metricContext: copy("Search Console laat zien hoe vaak de site in Google verscheen. De klant vertelde los daarvan dat er aanvragen binnenkwamen.", "Search Console shows how often the site appeared in Google. Separately, the client reported receiving enquiries."),
    proof: {
      kicker: copy("De opgeleverde website", "The delivered website"),
      title: copy("Van homepage naar eerste bericht", "From homepage to first message"),
      intro: copy("Drie schermen uit de versie die ik opleverde: de homepage, de sectorkaarten en de stap naar WhatsApp.", "Three screens from the version I delivered: the homepage, the sector cards and the step into WhatsApp."),
      frames: [
        { src: "/projects/live/atotz/bewijs-1-positionering.jpg", alt: copy("AtotZ positioneringsframe met de hero en de belofte Eerst vertrouwen. Dan contact.", "AtotZ positioning frame showing the hero and the promise Trust first. Then contact."), caption: copy("Positionering", "Positioning") },
        { src: "/projects/live/atotz/bewijs-2-sectorroutes.jpg", alt: copy("AtotZ sectorroutesframe met sectorkaarten voor herkenning en keuze", "AtotZ sector routes frame with sector cards for recognition and choice"), caption: copy("Sectorroutes", "Sector routes") },
        { src: "/projects/live/atotz/bewijs-3-contactflow.jpg", alt: copy("AtotZ contactflowframe met de WhatsApp-route van sectorherkenning naar voorbereid bericht", "AtotZ contact flow frame showing the WhatsApp route from sector recognition to prepared message"), caption: copy("Contactflow", "Contact flow") },
      ],
    },
    contribution: {
      title: copy("Na de lancering nam de klant het beheer over.", "After launch, the client took over the site."),
      paragraphs: [
        copy("Na twee weken nazorg droeg ik de site over. Sindsdien beheert AtotZ de site zelf. De beelden in deze case komen uit mijn oplevering.", "I handed over the site after two weeks of support. AtotZ has managed it since. The images here show the version I delivered."),
      ],
      evidenceNote: copy("Klantreactie: “De aanvragen komen binnen, maar je hebt ons goed de richting van professionaliteit in geduwd met deze website.” Search Console: 2,24K vertoningen en gemiddelde positie 18,6.", "Client response: “The enquiries are coming in, and this website really pushed us in the direction of professionalism.” Search Console: 2.24K impressions and average position 18.6."),
    },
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
        { label: copy("Resultaat", "Outcome"), value: copy("€2K+ boekingswaarde sinds juli 2026 · volgens de klant", "€2K+ booking value since July 2026 · client-reported") },
      ],
      image: "/projects/live/oppas/hero-section.jpg",
      imageAlt: copy("Herosectie van de live website van Oppas by Chaima", "Hero section of the live Oppas by Chaima website"),
      caption: copy("Herosectie · live sinds juli 2026", "Hero section · live since July 2026"),
      annotation: copy("zacht van toon, concreet in de route ↘", "soft in tone, concrete in its journey ↘"),
    },
    snapshot: [
      { label: copy("Probleem", "Problem"), value: copy("Ouders kiezen geen los oppasuur; ze zoeken zekerheid over wie thuis binnenkomt en hoe diegene met hun kind omgaat.", "Parents are not buying an isolated hour of childcare; they need certainty about who enters their home and how that person cares for their child.") },
      { label: copy("Oplossing", "Solution"), value: copy("Een rustige route verbindt Chaima’s ervaring, vier concrete stappen, thuisritme, oudervragen en een gerichte WhatsApp-intake.", "A calm journey connects Chaima’s experience, four concrete steps, family routines, parent questions and a focused WhatsApp intake.") },
      { label: copy("Resultaat", "Outcome"), value: copy("Meer dan €2.000 aan boekingen sinds de lancering in juli 2026, zoals door de eigenaar gerapporteerd.", "More than €2,000 in bookings since launching in July 2026, as reported by the owner.") },
    ],
    cards: [
      {
        number: "01", eyebrow: copy("De echte keuze", "The real decision"),
        title: copy("Ouders willen eerst weten wie er komt oppassen", "Parents want to know who will be caring for their children"),
        body: copy("De website moest veel meer doen dan beschikbaarheid tonen. Chaima’s pedagogische achtergrond, ervaring en manier van communiceren moesten al vóór de kennismaking voelbaar worden.", "The website had to do far more than show availability. Chaima’s educational background, experience and way of communicating needed to feel tangible before the introduction."),
        note: copy("Vertrouwen werd de informatiearchitectuur, niet alleen de uitstraling.", "Trust became the information architecture, not just the visual mood."),
        tone: "oppas-paper", image: "/projects/live/oppas/kennismaking-funnel.jpg",
        imageAlt: copy("Kennismaking, taalkeuze en eerste contact bij Oppas by Chaima", "Introduction, language choice and first contact for Oppas by Chaima"),
        annotation: copy("het gevoel van thuis, vóór het eerste gesprek", "the feeling of home, before the first conversation"),
      },
      {
        number: "02", eyebrow: copy("De vertrouwensroute", "The trust journey"),
        title: copy("Van kennismaking naar beschikbaarheid", "From getting to know Chaima to checking availability"),
        body: copy("Wie is Chaima? Hoe verloopt het contact? Wat gebeurt er tijdens een oppasmoment? Wat kost het en welke afspraken maken we vooraf? Vier concrete stappen veranderen een ongrijpbare dienst in een voorstelbare ervaring.", "Who is Chaima? How does contact work? What happens during a booking? What does it cost and what do we agree upfront? Four concrete steps turn an intangible service into an experience parents can picture."),
        note: copy("De route geeft controle terug zonder de warmte weg te organiseren.", "The journey gives parents control without organising the warmth out of it."),
        tone: "oppas-sand", image: "/projects/live/oppas/thuis-ritme-oppas-moment.jpg",
        imageAlt: copy("Sectie met vier oppasmomenten rond thuisritme", "Section with four childcare moments around home rhythm"),
        tags: [copy("4 duidelijke stappen", "4 clear steps"), copy("Tarief vóór contact", "Rate before contact"), copy("FAQ als bewijs", "FAQs as evidence")],
      },
      {
        number: "03", eyebrow: copy("Van herkenning naar intake", "From recognition to intake"),
        title: copy("Drie talen en vijf vragen voor de eerste intake", "Three languages and five questions for the first enquiry"),
        body: copy("Nederlands, Engels en Frans krijgen ieder eigen metadata en taalinstellingen. De vooraf ingevulde WhatsApp-intake vraagt naam, plaats, huisdieren, kinderen met leeftijden en gewenst oppasmoment.", "Dutch, English and French each receive their own metadata and language settings. The pre-filled WhatsApp intake asks for name, location, pets, children and ages, and the desired booking moment."),
        note: copy("Laagdrempelig voor de ouder. Betere context voor Chaima.", "Low effort for the parent. Better context for Chaima."),
        tone: "oppas-terracotta", image: "/projects/live/oppas/kennismaking-funnel.jpg",
        imageAlt: copy("Funnel-elementen met WhatsApp-intake, taalkeuze en beschikbaarheidsvraag", "Funnel elements with WhatsApp intake, language choice and availability request"),
        annotation: copy("menselijk contact, maar met context ↗", "human contact, but with context ↗"),
      },
      {
        number: "04", eyebrow: copy("Het eerste resultaat", "The first outcome"),
        title: copy("De talen volgen de klantenkring", "The languages reflect her client base"),
        body: copy("Chaima spreekt naast Nederlands ook Engels en Frans, net als een deel van de gezinnen waar ze eerder oppaste. Daarom drie versies, die ze zelf heeft nagekeken. Na drie maanden komt 43% van het zoekverkeer via die twee pagina’s binnen.", "Alongside Dutch, Chaima speaks English and French, as did some of the families she used to sit for. Hence three versions, which she checked herself. Three months in, 43% of search traffic arrives through those two pages."),
        note: copy("Boekingswaarde is klantgerapporteerd, technische bevindingen zijn publiek gecontroleerd. De zoekcijfers zijn klein: ze zeggen wie haar vindt, niet dat de site nieuwe ouders werft.", "Booking value is client-reported, technical findings were checked publicly. The search figures are small: they say who finds her, not that the site is winning new parents."),
        tone: "oppas-ink", metrics: true,
      },
    ],
    metrics: [
      { value: "€2K+", label: copy("boekingswaarde sinds juli 2026", "booking value since July 2026"), source: copy("Door eigenaar gerapporteerd", "Owner-reported") },
      { value: "03", label: copy("gelokaliseerde taalversies", "localised language versions"), source: copy("Publieke audit", "Public audit") },
      { value: "05", label: copy("velden in de WhatsApp-intake", "fields in the WhatsApp intake"), source: copy("Live route", "Live journey") },
      { value: "0", label: copy("kapotte beelden of mobiele overflow", "broken images or mobile overflow"), source: copy("Desktop + mobiel", "Desktop + mobile") },
    ],
    metricContext: copy("Alle drie taalpagina’s gaven een succesvolle respons, met eigen taalcode, canonical en social metadata. Alle zeven gecontroleerde afbeeldingen hebben een ingevulde alt-tekst. Search Console, 15 juli tot 14 oktober 2026: 35 klikken op 255 vertoningen, waarvan vijftien via de Engelse en Franse pagina’s.", "All three language pages returned successfully, with their own language code, canonical and social metadata. All seven checked images have non-empty alt text. Search Console, 15 July to 14 October 2026: 35 clicks from 255 impressions, fifteen of them through the English and French pages."),
    proof: {
      kicker: copy("Live ervaring / warm én concreet", "Live experience / warm and concrete"),
      title: copy("Een huiselijke sfeer met een duidelijke volgende stap.", "A homelike atmosphere with a clear next step."),
      intro: copy("De illustraties brengen nabijheid; de website brengt volgorde. Samen ontstaat een kennismaking die zacht voelt en toch alle praktische oudervragen beantwoordt.", "The illustrations create closeness; the website creates order. Together they form an introduction that feels soft while answering practical parent questions."),
      frames: [
        { src: "/projects/live/oppas/overview-volledige-website.jpg", alt: copy("Volledige website-overview van Oppas by Chaima", "Full website overview of Oppas by Chaima"), caption: copy("Volledige route · vertrouwen naar contact", "Full journey · trust to contact") },
        { src: "/projects/live/oppas/pedagogische-achtergrond.jpg", alt: copy("Sectie over Chaima's pedagogische achtergrond", "Section about Chaima's pedagogical background"), caption: copy("Pedagogische basis · expertise voelbaar", "Pedagogical foundation · expertise made tangible") },
        { src: "/projects/live/oppas/thuis-ritme-oppas-moment.jpg", alt: copy("Vier kaarten over thuisritme en oppasmomenten", "Four cards about home rhythm and childcare moments"), caption: copy("Thuisritme · service concreet gemaakt", "Home rhythm · service made concrete") },
        { src: "/projects/live/oppas/testimonials.jpg", alt: copy("Ouderervaringen en testimonials op de website", "Parent reviews and testimonials on the website"), caption: copy("Ouderbewijs · vertrouwen bevestigd", "Parent proof · trust confirmed") },
        { src: "/projects/live/oppas/faq-whatsapp.jpg", alt: copy("FAQ en WhatsApp-contactblok van Oppas by Chaima", "FAQ and WhatsApp contact block of Oppas by Chaima"), caption: copy("FAQ + WhatsApp · twijfel naar actie", "FAQ + WhatsApp · doubt to action") },
      ],
    },
    contribution: {
      title: copy("Een meertalige site met een intake via WhatsApp", "A multilingual site with a WhatsApp intake"),
      paragraphs: [
        copy("Ik vertaalde positionering, oudervragen, Chaima’s ervaring en een warme visuele wereld naar een drietalige, responsive website met een directe intake.", "I translated positioning, parent questions, Chaima’s experience and a warm visual world into a trilingual responsive website with a direct intake."),
        copy("Sinds de lancering in juli 2026 is volgens de eigenaar meer dan €2.000 aan boekingswaarde gegenereerd. De publieke audit bevestigt de lokalisatie, toegankelijke beeldbeschrijvingen en mobiele stabiliteit.", "Since launching in July 2026, more than €2,000 in booking value has been generated according to the owner. The public audit confirms localisation, accessible image descriptions and mobile stability."),
      ],
      evidenceNote: copy("Bronnen: door de eigenaar gerapporteerde boekingswaarde en publieke audit van 8–9 september 2026.", "Sources: owner-reported booking value and public audit conducted on 8–9 September 2026."),
    },
  },
};

const pick = (locale: Locale, value: LocalCopy) => value[locale];

const designDecisions = {
  "atotz-detachering": [
    {
      title: copy("Contact via formulier én WhatsApp", "A choice between form and WhatsApp"),
      body: copy("Tijdens de bouw besprak ik met de eigenaren hoe werkgevers en kandidaten contact zouden opnemen. We hielden het vertrouwde formulier voor wie liever mailt en boden WhatsApp aan voor wie direct wil berichten. Bij een formulierinzending vermeldt de onderwerpregel of iemand personeel zoekt of werk zoekt. Zo ziet AtotZ het type aanvraag al in de inbox.", "While building the site, I discussed with the owners how employers and candidates might reach out. We kept the familiar form for people who prefer email and offered WhatsApp for anyone who wants to start a chat. The form puts ‘hiring staff’ or ‘looking for work’ in the email subject, so AtotZ can identify the enquiry from the inbox."),
    },
    {
      title: copy("De dienstverlening stelt het bureau voor", "Introduce the agency through its services"),
      body: copy("Ik stelde een pagina over de eigenaren voor. Zij wilden om privacyredenen buiten beeld blijven. Daarom legde ik per sector uit wat AtotZ doet en gaf ik de werkwijze een eigen plek op de site.", "I proposed a page introducing the owners. They preferred to stay out of public view, so I explained what AtotZ does in each sector and gave its working process a dedicated place on the site."),
    },
  ],
  "oppas-by-chaima": [
    {
      title: copy("Vijf vragen vóór het kennismaken", "Five questions before the introduction"),
      body: copy("Chaima wilde vóór een eerste gesprek weten wat een gezin nodig had. De vijf vragen in het WhatsApp-bericht kwamen voort uit haar circa tien jaar ervaring met pedagogisch werk, oppassen en studie. Naam, woonplaats, huisdieren, de leeftijden van de kinderen en het gewenste oppasmoment geven haar een vertrekpunt voor het gesprek.", "Chaima wanted some context about a family before the first conversation. The five questions in the WhatsApp message drew on around ten years of childcare and educational work and study. The parent’s name, location, pets, children’s ages and the requested time give her a starting point for the conversation."),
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

  const snapshotLabels: Record<ClientStory["theme"], { kicker: LocalCopy; title: LocalCopy; storyLabel: LocalCopy; contribution: LocalCopy }> = {
    hijama: {
      kicker: copy("Wat de praktijk online moest bewijzen", "What the practice had to prove online"),
      title: copy("Van behandelvraag naar persoonlijk contact", "From treatment question to personal contact"),
      storyLabel: copy("Hijama 'N Cups vertrouwensroute", "Hijama 'N Cups trust journey"),
      contribution: copy("Mijn rol / meetbare grens", "My role / evidence boundary"),
    },
    atotz: {
      kicker: copy("De opdracht", "The brief"),
      title: copy("Een eerste website voor AtotZ", "A first website for AtotZ"),
      storyLabel: copy("AtotZ sectorsiteverhaal", "AtotZ sector-site story"),
      contribution: copy("Oplevering en resultaat", "Delivery and outcome"),
    },
    oppas: {
      kicker: copy("Wat ouders eerst moesten voelen", "What parents needed to feel first"),
      title: copy("Van kennismaking naar een eerste aanvraag", "From introduction to first enquiry"),
      storyLabel: copy("Oppas by Chaima vertrouwensroute", "Oppas by Chaima trust journey"),
      contribution: copy("Mijn rol / klantgerapporteerd resultaat", "My role / client-reported result"),
    },
  };
  const caseLabels = snapshotLabels[story.theme];

  const pageStyle = {
    "--client-accent": project.accent,
  } as CSSProperties;

  return (
    <main ref={root} className={`tc-page tc-page-client tc-page-${story.theme}`} style={pageStyle} data-motion-project={project.slug} data-case-motion="pending">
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
        <CaseSectionIndex locale={locale} />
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
          {project.externalUrl ? (
            <a className="tc-hero-live" href={project.externalUrl} target="_blank" rel="noreferrer">
              {locale === "en" ? "View the live website" : "Bekijk de live website"} <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          <dl className="tc-hero-meta">
            {story.hero.meta.map((item) => <div key={item.label.nl}><dt>{pick(locale, item.label)}</dt><dd>{pick(locale, item.value)}</dd></div>)}
          </dl>
        </div>
        <figure className="tc-hero-media">
          <Image src={story.hero.image} alt={pick(locale, story.hero.imageAlt)} fill priority sizes="(max-width: 760px) 100vw, 58vw" />
          <span className="cc-hero-note">{pick(locale, story.hero.annotation)}</span>
          <figcaption>{pick(locale, story.hero.caption)}</figcaption>
        </figure>
      </header>

      <section className="tc-snapshot" id="case-context" aria-labelledby={`${project.slug}-snapshot-title`}>
        <header>
          <p>{pick(locale, caseLabels.kicker)}</p>
          <h2 id={`${project.slug}-snapshot-title`}>{pick(locale, caseLabels.title)}</h2>
        </header>
        <div className="tc-snapshot-grid">
          {story.snapshot.map((item) => <article key={item.label.nl}><span>{pick(locale, item.label)}</span><p>{pick(locale, item.value)}</p></article>)}
        </div>
      </section>

      <CaseDecisions
        locale={locale}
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

      {story.theme === "hijama" && <HijamaHomepageProcess locale={locale} />}

      <section className="tc-deck" id="case-process" aria-label={pick(locale, caseLabels.storyLabel)}>
        {story.cards.map((card, index) => (
          <article className={`tc-card-shell tc-tone-${card.tone}`} id={`chapter-${card.number}`} key={card.number} style={{ "--tc-index": index + 1 } as CSSProperties}>
            <div className="tc-card">
              <span className="tc-card-dim" aria-hidden="true" />
              <div className="tc-card-copy">
                <div className="tc-card-index"><span>{card.number}</span><span>04</span></div>
                <p className="tc-mask tc-card-eyebrow"><span>{pick(locale, card.eyebrow)}</span></p>
                <h2 className="tc-mask"><span>{pick(locale, card.title)}</span></h2>
                <p className="tc-mask tc-card-body"><span>{pick(locale, card.body)}</span></p>
                <p className="tc-mask tc-card-note"><span>{pick(locale, card.note)}</span></p>
                {card.tags ? <div className="cc-card-tags">{card.tags.map((tag) => <span key={tag.nl}>{pick(locale, tag)}</span>)}</div> : null}
              </div>
              <div className={`tc-card-media ${card.metrics ? "cc-card-metrics" : ""}`}>
                {card.metrics ? (
                  <div className="cc-metric-board">
                    <header><span>{locale === "en" ? "Evidence ledger" : "Bewijsregister"}</span><strong>{project.name}</strong></header>
                    <dl>
                      {story.metrics.map((metric) => (
                        <div key={metric.label.nl}><dt>{metric.value}</dt><dd>{pick(locale, metric.label)}<small>{pick(locale, metric.source)}</small></dd></div>
                      ))}
                    </dl>
                    <p>{pick(locale, story.metricContext)}</p>
                  </div>
                ) : card.image && card.imageAlt ? (
                  <>
                    <Image src={card.image} alt={pick(locale, card.imageAlt)} fill style={card.image.endsWith("/faq-questions.jpg") ? { objectFit: "contain" } : undefined} sizes="(max-width: 760px) 92vw, 54vw" />
                    {card.annotation ? <span className="cc-media-note">{pick(locale, card.annotation)}</span> : null}
                  </>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="tc-proof" id="case-evidence" aria-labelledby={`${project.slug}-proof-title`}>
        <header className="tc-proof-heading">
          <p>{pick(locale, story.proof.kicker)}</p>
          <h2 id={`${project.slug}-proof-title`}>{pick(locale, story.proof.title)}</h2>
          <p>{pick(locale, story.proof.intro)}</p>
        </header>
        <div className="tc-proof-grid">
          {story.proof.frames.map((frame) => (
            <figure className="tc-proof-frame" key={frame.src}>
              <div className="tc-proof-media"><Image src={frame.src} alt={pick(locale, frame.alt)} fill sizes="(max-width: 760px) 82vw, 52vw" /></div>
              <figcaption><span>{pick(locale, frame.caption)}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="tc-contribution" id="case-outcome">
        <p>{pick(locale, caseLabels.contribution)}</p>
        <div>
          <h2>{pick(locale, story.contribution.title)}</h2>
          {story.contribution.paragraphs.map((paragraph) => <p key={paragraph.nl}>{pick(locale, paragraph)}</p>)}
          <small className="cc-evidence-note">{pick(locale, story.contribution.evidenceNote)}</small>
          <a className="tc-live-link" href={project.externalUrl} target="_blank" rel="noreferrer">{locale === "en" ? "View the live website" : "Bekijk de live website"} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>

      <footer className="tc-footer">
        <p>{locale === "en" ? "Next case study" : "Volgende case"}</p>
        <a href={localeHref(`/cases/${nextCase.slug}`, locale)}><span>{nextCase.name}</span><ArrowUpRight aria-hidden="true" /></a>
        <div><span>Abdelrahman / Product &amp; UX/UI designer</span><span>© 2026</span></div>
      </footer>
    </main>
  );
}
