import type { Locale } from "../i18n";
import { ConceptCaseExperience, type ConceptStory } from "./ConceptCaseExperience";
import type { CaseStyleGuideData } from "./CaseStyleGuide";

const styleGuide: CaseStyleGuideData = {
  project: "Guidance Travel",
  logo: "/projects/guidance-2026/logo.webp",
  logoAlt: "Guidance Travel logo",
  displayFont: "Neue Haas Unica Pro",
  displayUse: "Headlines / identiteit",
  interfaceFont: "Work Sans",
  interfaceUse: "Body / interface / helderheid",
  variant: "guidance",
  colors: [
    { name: "Cosmic orange", value: "#FF9E43", ink: "#1E1E1E" },
    { name: "Toned black", value: "#1E1E1E", ink: "#FFF6EE" },
    { name: "Light beige", value: "#FFF6EE", ink: "#1E1E1E" },
    { name: "Off-white", value: "#F1F1F1", ink: "#1E1E1E" },
  ],
};


const story: ConceptStory = {
  "slug": "guidance-travel",
  "theme": "guidance",
  "name": "Guidance Travel",
  "title": {
    "nl": "Een reis kiezen die bij je past.",
    "en": "Choose a trip that fits your needs."
  },
  "summary": {
    "nl": "Een reisconcept voor hadj en umrah. Een enquête met 21 deelnemers gaf richting aan de informatie die ik bij pakketten, begeleiding en praktische vragen plaatste.",
    "en": "A travel concept for Hajj and Umrah. A survey with 21 respondents guided the information I placed alongside packages, guides and practical questions."
  },
  "role": {
    "nl": "Onderzoekssynthese · Productrichting · UX/UI",
    "en": "Research synthesis · Product direction · UX/UI"
  },
  "status": {
    "nl": "Enquête beschikbaar · ontwerp nog in gebruik te toetsen",
    "en": "Survey available · usability testing ahead"
  },
  "hero": {
    "src": "/projects/guidance-2026/package-comparison.jpg",
    "width": 1500,
    "height": 1500,
    "caption": {
      "nl": "Reispakketten met filters, inclusies en prijzen",
      "en": "Travel packages with filters, inclusions and prices"
    }
  },
  "chapters": [
    {
      "id": "case-context",
      "nl": "De vraag",
      "en": "The question",
      "title": {
        "nl": "Wat wil je weten vóór je boekt?",
        "en": "What do you need to know before booking?"
      }
    },
    {
      "id": "case-decisions",
      "nl": "Ontwerpkeuzes",
      "en": "Design decisions",
      "title": {
        "nl": "Van enquête naar pakketkeuze",
        "en": "From survey to package choice"
      }
    },
    {
      "id": "case-process",
      "nl": "De reisroute",
      "en": "The journey",
      "title": {
        "nl": "Van vergelijken naar praktische vragen",
        "en": "From comparison to practical questions"
      }
    },
    {
      "id": "case-evidence",
      "nl": "De schermen",
      "en": "The screens",
      "title": {
        "nl": "Pakketten vergelijken op ieder formaat",
        "en": "Compare packages at every size"
      }
    },
    {
      "id": "case-outcome",
      "nl": "Volgende stap",
      "en": "Next step",
      "title": {
        "nl": "Welke vragen blijven bij de keuze open?",
        "en": "What questions remain when choosing?"
      }
    }
  ],
  "notes": [
    {
      "title": {
        "nl": "Waar het begon",
        "en": "Where it started"
      },
      "body": {
        "nl": "De enquête ging over welke informatie reizigers nodig hebben bij het kiezen van een reis. Het programma, de inbegrepen onderdelen en de prijsopbouw kwamen terug in de antwoorden.",
        "en": "The survey asked what information travellers need when choosing a trip. Itineraries, inclusions and the price breakdown appeared in the responses."
      }
    },
    {
      "title": {
        "nl": "De ontwerpvraag",
        "en": "The design question"
      },
      "body": {
        "nl": "Hoe breng je pakketinhoud, prijs en begeleiding samen bij het moment waarop een reiziger vergelijkt?",
        "en": "How can package contents, price and guidance come together at the point where a traveller compares options?"
      }
    },
    {
      "title": {
        "nl": "Mijn bijdrage",
        "en": "My contribution"
      },
      "body": {
        "nl": "Ik vertaalde de antwoorden naar een pakketindeling, keuzehulp en pagina’s voor begeleiding en praktische vragen.",
        "en": "I translated the responses into a package structure, selection filters, and pages for guidance and practical questions."
      }
    }
  ],
  "research": {
    "body": {
      "nl": "Van de 21 deelnemers noemden 17 het reisprogramma, 15 de inbegrepen onderdelen en 13 de prijsopbouw. Ik gebruikte die antwoorden om de informatie in het ontwerp te prioriteren. De kleine enquête geeft richting aan de probleemstelling.",
      "en": "Of the 21 respondents, 17 mentioned the itinerary, 15 the inclusions and 13 the price breakdown. I used those responses to prioritise information in the design. This small survey gives direction to the problem framing."
    },
    "metrics": [
      {
        "value": "17 / 21",
        "label": {
          "nl": "Reisprogramma",
          "en": "Itinerary"
        }
      },
      {
        "value": "15 / 21",
        "label": {
          "nl": "Inbegrepen onderdelen",
          "en": "Inclusions"
        }
      },
      {
        "value": "13 / 21",
        "label": {
          "nl": "Prijsopbouw",
          "en": "Price breakdown"
        }
      }
    ]
  },
  "decisions": [
    {
      "title": {
        "nl": "Een vaste opbouw voor pakketten",
        "en": "A consistent package structure"
      },
      "body": {
        "nl": "Bij elk pakket staan periode, prijs en inbegrepen onderdelen in dezelfde volgorde. Filters voor onder meer prijs, reisperiode en groepsgrootte staan naast het aanbod. Die onderdelen sluiten aan op de informatiebehoefte uit de enquête.",
        "en": "Each package presents dates, price and inclusions in the same order. Filters for price, travel period and group size sit beside the options. These elements respond to the information needs raised in the survey."
      },
      "note": {
        "nl": "Vergelijken op dezelfde onderdelen",
        "en": "Compare the same elements"
      },
      "image": {
        "src": "/projects/guidance-2026/package-comparison.jpg",
        "width": 1500,
        "height": 1500,
        "caption": {
          "nl": "Dezelfde informatievolgorde per pakket",
          "en": "The same information order for each package"
        }
      }
    },
    {
      "title": {
        "nl": "De begeleiding en vragen een eigen plek",
        "en": "A place for guides and practical questions"
      },
      "body": {
        "nl": "Ik werkte de begeleiding en veelgestelde vragen verder uit op een eigen pagina. Daarmee kreeg de praktische kant van de reis ruimte naast de pakketprijzen.",
        "en": "I developed the guides and frequently asked questions on a dedicated page. This gave the practical side of the journey room alongside the package prices."
      },
      "note": {
        "nl": "De begeleiding hoort bij de afweging",
        "en": "Guidance is part of the choice"
      },
      "image": {
        "src": "/projects/guidance-2026/faq-desktop.webp",
        "width": 1500,
        "height": 3849,
        "caption": {
          "nl": "Gidsen en praktische vragen op desktop",
          "en": "Guides and practical questions on desktop"
        }
      }
    }
  ],
  "visual": {
    "title": {
      "nl": "Oranje maakt de boekingsactie herkenbaar",
      "en": "Orange distinguishes the booking action"
    },
    "body": {
      "nl": "Zwart en gebroken wit dragen de pakketinhoud. Oranje onderscheidt de boekingsknop van de knop voor meer informatie. Neue Haas Unica Pro is opgenomen voor de koppen en Work Sans voor de interface. De foto’s geven elk pakket een eigen beeld.",
      "en": "Black and off-white carry the package information. Orange distinguishes the booking button from the button for more details. Neue Haas Unica Pro is specified for headings and Work Sans for the interface. Photography gives each package its own image."
    },
    "image": {
      "src": "/projects/guidance-2026/package-comparison.jpg",
      "width": 1500,
      "height": 1500,
      "caption": {
        "nl": "Boeken en details bekijken krijgen een eigen nadruk",
        "en": "Booking and viewing details have distinct emphasis"
      }
    }
  },
  "flow": {
    "body": {
      "nl": "De landing introduceert de reisorganisatie en het aanbod. Het pakketoverzicht maakt de vergelijking mogelijk. De pagina met gidsen en vragen werkt de begeleiding verder uit.",
      "en": "The landing introduces the travel service and its options. The package overview supports comparison. The guides and questions page develops the guidance further."
    },
    "images": [
      {
        "src": "/projects/guidance-2026/landing-desktop.webp",
        "width": 1500,
        "height": 9172,
        "caption": {
          "nl": "De introductie en het aanbod",
          "en": "The introduction and travel options"
        }
      },
      {
        "src": "/projects/guidance-2026/plans-desktop.webp",
        "width": 1500,
        "height": 7430,
        "caption": {
          "nl": "Pakketten en filters",
          "en": "Packages and filters"
        }
      },
      {
        "src": "/projects/guidance-2026/faq-desktop.webp",
        "width": 1500,
        "height": 3849,
        "caption": {
          "nl": "Gidsen en veelgestelde vragen",
          "en": "Guides and frequently asked questions"
        }
      }
    ]
  },
  "responsive": {
    "body": {
      "nl": "De pakketpagina is ook voor tablet en telefoon uitgewerkt. De kleinere formaten houden prijs en inbegrepen onderdelen bij elk pakket.",
      "en": "The package page was also designed for tablet and phone. The smaller formats keep price and inclusions with each package."
    },
    "images": [
      {
        "src": "/projects/guidance-2026/plans-tablet.webp",
        "width": 760,
        "height": 5420,
        "caption": {
          "nl": "De pakketpagina op tablet",
          "en": "The package page on tablet"
        }
      },
      {
        "src": "/projects/guidance-2026/plans-mobile.webp",
        "width": 480,
        "height": 13021,
        "caption": {
          "nl": "De pakketpagina op telefoon",
          "en": "The package page on phone"
        }
      }
    ]
  },
  "outcome": {
    "nl": "De enquête gaf prioriteiten voor de pakketinformatie. De schermen laten zien hoe ik die vertaalde naar een reisconcept. In een volgende test wil ik reizigers een pakket laten kiezen en laten toelichten welke informatie ze gebruiken en welke vragen overblijven. Met een reisorganisatie moet daarna worden uitgewerkt hoe beschikbaarheid, boekingen en contact worden afgehandeld.",
    "en": "The survey set priorities for package information, and the screens show how I translated those into a travel concept. In a next test, I want travellers to choose a package and explain what information they use and what questions remain. Availability, booking and contact handling would then need to be developed with a travel organiser."
  }
};

export function GuidanceTravelExperience({ locale = "nl" }: { locale?: Locale }) {
  const system = {
    ...styleGuide,
    displayUse: locale === "en" ? "Headings for travel options and packages" : "Koppen bij reisaanbod en pakketten",
    interfaceUse: locale === "en" ? "Interface, prices and package information" : "Interface, prijzen en pakketonderdelen",
  };
  return <ConceptCaseExperience story={story} system={system} locale={locale} />;
}
