import type { Locale } from "../i18n";
import { ConceptCaseExperience, type ConceptStory } from "./ConceptCaseExperience";
import type { CaseStyleGuideData } from "./CaseStyleGuide";

const styleGuide: CaseStyleGuideData = {
  project: "Ayn Al-Hikmah",
  logo: "/projects/ayn-2026/logo.webp",
  logoAlt: "Ayn Al-Hikmah logo",
  displayFont: "Tajawal",
  displayUse: "Headlines / richting",
  interfaceFont: "Lora",
  interfaceUse: "Body / lezen / rust",
  variant: "ayn",
  colors: [
    { name: "Bordeaux", value: "#401818", ink: "#FFF3E9" },
    { name: "Mango", value: "#FED496", ink: "#401818" },
    { name: "Cream", value: "#FFEED5", ink: "#401818" },
    { name: "Warm beige", value: "#FFF3E9", ink: "#401818" },
  ],
};


const story: ConceptStory = {
  "slug": "ayn-al-hikmah",
  "theme": "ayn",
  "name": "Ayn Al-Hikmah",
  "title": {
    "nl": "Een boek kiezen en verder leren.",
    "en": "Choose a book and keep learning."
  },
  "summary": {
    "nl": "Een concept voor een boekhandel met leerondersteuning. Ik werkte de route uit van een titel ontdekken naar begrijpen wat je ermee kunt leren en welke begeleiding erop aansluit.",
    "en": "A concept for a bookshop with learning support. I designed the journey from discovering a title to understanding what it offers and how to continue learning."
  },
  "role": {
    "nl": "Productrichting · UX/UI",
    "en": "Product direction · UX/UI"
  },
  "status": {
    "nl": "Zelfstandig concept · gebruik nog te toetsen",
    "en": "Independent concept · usability testing ahead"
  },
  "hero": {
    "src": "/projects/ayn-2026/book-detail.jpg",
    "width": 1700,
    "height": 1400,
    "caption": {
      "nl": "Boekdetail met auteur, taal, onderwerp en aankoopkeuze",
      "en": "Book detail with author, language, subject and purchase options"
    }
  },
  "chapters": [
    {
      "id": "case-context",
      "nl": "De vraag",
      "en": "The question",
      "title": {
        "nl": "Thuis verder leren na Medina",
        "en": "Continue learning after Medina"
      }
    },
    {
      "id": "case-decisions",
      "nl": "Ontwerpkeuzes",
      "en": "Design decisions",
      "title": {
        "nl": "De context bij een boekkeuze",
        "en": "Give a book choice context"
      }
    },
    {
      "id": "case-process",
      "nl": "De route",
      "en": "The journey",
      "title": {
        "nl": "Van catalogus naar ondersteuning",
        "en": "From catalogue to learning support"
      }
    },
    {
      "id": "case-evidence",
      "nl": "De schermen",
      "en": "The screens",
      "title": {
        "nl": "Boeken ontdekken, vergelijken en bekijken",
        "en": "Discover, compare and explore books"
      }
    },
    {
      "id": "case-outcome",
      "nl": "Volgende stap",
      "en": "Next step",
      "title": {
        "nl": "Begrijpen lezers waar ze kunnen beginnen?",
        "en": "Do readers know where to start?"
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
        "nl": "De vraag achter het concept was hoe je thuis verder leert na een verblijf in Medina. Boeken vinden is één stap. Weten waar je kunt beginnen en welke hulp beschikbaar is, vraagt om extra context.",
        "en": "The concept began with a question about continuing to study after a stay in Medina. Finding a book is one step. Knowing where to start and what support is available calls for more context."
      }
    },
    {
      "title": {
        "nl": "De ontwerpvraag",
        "en": "The design question"
      },
      "body": {
        "nl": "Hoe verbind je een boekhandel met begeleiding bij het leren, zodat een lezer de titel én het vervolg kan bekijken?",
        "en": "How can a bookshop connect with learning support so readers can explore both the title and what comes next?"
      }
    },
    {
      "title": {
        "nl": "Mijn bijdrage",
        "en": "My contribution"
      },
      "body": {
        "nl": "Ik bepaalde de productrichting en ontwierp de catalogus, boekdetailpagina en het leerpad.",
        "en": "I set the product direction and designed the catalogue, book detail page and learning path."
      }
    }
  ],
  "decisions": [
    {
      "title": {
        "nl": "Context vóór de aankoop",
        "en": "Context before purchase"
      },
      "body": {
        "nl": "Op de boekdetailpagina staan auteur, taal en categorie bij de titel. Uitleg over de inhoud staat boven de aankoopknop. Zo maakte ik die informatie onderdeel van het keuzemoment.",
        "en": "On the book detail page, author, language and category sit beside the title. An explanation of the content appears above the purchase button. I made that information part of the choice."
      },
      "note": {
        "nl": "Eerst begrijpen wat je bekijkt",
        "en": "Understand the title before choosing"
      },
      "image": {
        "src": "/projects/ayn-2026/book-detail.jpg",
        "width": 1700,
        "height": 1400,
        "caption": {
          "nl": "De informatie boven de aankoopknop",
          "en": "The information above the purchase button"
        }
      }
    },
    {
      "title": {
        "nl": "Een vervolg bij de boekhandel",
        "en": "A next step alongside the bookshop"
      },
      "body": {
        "nl": "Ik werkte naast de catalogus een leeromgeving uit met taalondersteuning en live sessies. Het leerpad maakt zichtbaar welke ondersteuning het concept naast boeken aanbiedt.",
        "en": "Alongside the catalogue, I designed a learning environment with language support and live sessions. The learning path shows what support the concept offers alongside books."
      },
      "note": {
        "nl": "De boekkeuze krijgt een vervolg",
        "en": "The book choice has a next step"
      },
      "image": {
        "src": "/projects/ayn-2026/tablets.webp",
        "width": 2200,
        "height": 1467,
        "caption": {
          "nl": "Het leerconcept op tablets",
          "en": "The learning concept on tablets"
        }
      }
    }
  ],
  "visual": {
    "title": {
      "nl": "Koppen voor kiezen, leestekst voor uitleg",
      "en": "Headings for choosing, text for reading"
    },
    "body": {
      "nl": "Tajawal geeft de koppen een compact karakter. Lora onderscheidt de langere uitleg. Bordeaux markeert de aankoopknop, terwijl de lichte crèmevlakken de boekafbeelding en tekst ruimte geven. Mango is het aanvullende accent in het leerconcept.",
      "en": "Tajawal gives headings a compact character. Lora distinguishes longer explanations. Burgundy marks the purchase button, while light cream surfaces give the book image and text room. Mango is the supporting accent in the learning concept."
    },
    "image": {
      "src": "/projects/ayn-2026/book-detail.jpg",
      "width": 1700,
      "height": 1400,
      "caption": {
        "nl": "Bordeaux aankoopknop naast inhoudelijke uitleg",
        "en": "Burgundy purchase button alongside content information"
      }
    }
  },
  "flow": {
    "body": {
      "nl": "De landing introduceert de combinatie van boeken en ondersteuning. De winkel biedt de catalogus. De detailpagina geeft ruimte aan het boek en de uitleg. De beelden zijn volledig te openen om de paginaopbouw te bekijken.",
      "en": "The landing introduces books and support together. The shop presents the catalogue, and the detail page gives room to the book and its description. Each image opens in full to inspect the page structure."
    },
    "images": [
      {
        "src": "/projects/ayn-2026/landing-desktop.webp",
        "width": 1700,
        "height": 8781,
        "caption": {
          "nl": "De introductie van de boekhandel en leeromgeving",
          "en": "Introducing the bookshop and learning environment"
        }
      },
      {
        "src": "/projects/ayn-2026/shop-desktop.webp",
        "width": 1700,
        "height": 8329,
        "caption": {
          "nl": "De catalogus als ingang naar een titel",
          "en": "The catalogue as the way into a title"
        }
      },
      {
        "src": "/projects/ayn-2026/detail-desktop.webp",
        "width": 1700,
        "height": 6592,
        "caption": {
          "nl": "De volledige boekdetailpagina",
          "en": "The full book detail page"
        }
      }
    ]
  },
  "responsive": {
    "body": {
      "nl": "De telefoon- en tabletbeelden laten zien hoe catalogus, boekinformatie en ondersteuning op kleinere schermen zijn uitgewerkt.",
      "en": "The phone and tablet designs show how the catalogue, book information and support were arranged on smaller screens."
    },
    "images": [
      {
        "src": "/projects/ayn-2026/phones.webp",
        "width": 2000,
        "height": 1333,
        "caption": {
          "nl": "De telefoonontwerpen",
          "en": "The phone designs"
        }
      },
      {
        "src": "/projects/ayn-2026/tablets.webp",
        "width": 2200,
        "height": 1467,
        "caption": {
          "nl": "De tabletontwerpen",
          "en": "The tablet designs"
        }
      }
    ]
  },
  "outcome": {
    "nl": "De catalogus, boekdetailpagina en het leerpad vormen samen de uitgewerkte productrichting. Ik wil een lezer een titel laten kiezen en vervolgens laten aanwijzen welke ondersteuning daarbij beschikbaar is. Dat maakt zichtbaar of de samenhang die ik ontwierp ook wordt begrepen. Wie de catalogus en begeleiding beheert, vraagt daarna een aparte uitwerking.",
    "en": "The catalogue, book detail page and learning path form the developed product direction. I want a reader to choose a title and then identify the support available alongside it. That would show whether the connection I designed is understood. Responsibility for maintaining the catalogue and providing guidance needs separate development."
  }
};

export function AynAlHikmahExperience({ locale = "nl" }: { locale?: Locale }) {
  const system = {
    ...styleGuide,
    displayUse: locale === "en" ? "Headings for the catalogue and learning environment" : "Koppen voor catalogus en leeromgeving",
    interfaceUse: locale === "en" ? "Longer explanations beside a title" : "Langere uitleg bij een titel",
  };
  return <ConceptCaseExperience story={story} system={system} locale={locale} />;
}
