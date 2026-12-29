import type { Locale } from "../i18n";
import { ConceptCaseExperience, type ConceptStory } from "./ConceptCaseExperience";
import type { CaseStyleGuideData } from "./CaseStyleGuide";

const styleGuide: CaseStyleGuideData = {
  project: "Bayn Signal",
  logo: "/projects/bayn-2026/logo.webp",
  logoAlt: "Bayn Signal logo",
  displayFont: "Inter",
  displayUse: "Headlines / signalen",
  interfaceFont: "Sana",
  interfaceUse: "Body / context / helderheid",
  variant: "bayn",
  colors: [
    { name: "Deep green", value: "#13433A", ink: "#EAF0E9" },
    { name: "Signal green", value: "#77AE98", ink: "#13433A" },
    { name: "Light sage", value: "#EAF0E9", ink: "#13433A" },
    { name: "Warm beige", value: "#F5F1E8", ink: "#13433A" },
  ],
};


const story: ConceptStory = {
  "slug": "bayn-signal",
  "theme": "bayn",
  "name": "Bayn Signal",
  "title": {
    "nl": "Van lokaal signaal naar vervolgstap.",
    "en": "From local update to next step."
  },
  "summary": {
    "nl": "Een concept voor lokale updates met bron, context en praktische betekenis. Ik onderzocht in het ontwerp hoe nieuwe bewoners vanuit een bericht kunnen bepalen wat relevant is voor hun situatie.",
    "en": "A concept for local updates with sources, context and practical meaning. Through the design, I explored how new residents could decide what an update means for their situation."
  },
  "role": {
    "nl": "Productrichting · Editorial UX · UI",
    "en": "Product direction · Editorial UX · UI"
  },
  "status": {
    "nl": "Zelfstandig concept · aannames nog te toetsen",
    "en": "Independent concept · assumptions to test"
  },
  "hero": {
    "src": "/projects/bayn-2026/article-opening.jpg",
    "width": 1440,
    "height": 1540,
    "caption": {
      "nl": "De opening van een lokaal artikel",
      "en": "The opening of a local article"
    }
  },
  "chapters": [
    {
      "id": "case-context",
      "nl": "De vraag",
      "en": "The question",
      "title": {
        "nl": "Wat betekent dit bericht voor mij?",
        "en": "What does this update mean for me?"
      }
    },
    {
      "id": "case-decisions",
      "nl": "Ontwerpkeuzes",
      "en": "Design decisions",
      "title": {
        "nl": "Een bericht krijgt bron en betekenis",
        "en": "Give an update a source and context"
      }
    },
    {
      "id": "case-process",
      "nl": "De leesroute",
      "en": "The reading journey",
      "title": {
        "nl": "Van overzicht naar artikel",
        "en": "From overview to article"
      }
    },
    {
      "id": "case-evidence",
      "nl": "De schermen",
      "en": "The screens",
      "title": {
        "nl": "Dezelfde inhoud op kleinere schermen",
        "en": "The same content on smaller screens"
      }
    },
    {
      "id": "case-outcome",
      "nl": "Volgende stap",
      "en": "Next step",
      "title": {
        "nl": "Vindt een lezer de juiste vervolgstap?",
        "en": "Can readers find their next step?"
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
        "nl": "Bayn vertrekt vanuit de aanname dat nieuwe bewoners bij onderwerpen als vervoer en wonen lokale context nodig hebben. Die aanname gaf richting aan het ontwerp.",
        "en": "Bayn starts from the assumption that new residents need local context on subjects such as transport and housing. That assumption guided the design."
      }
    },
    {
      "title": {
        "nl": "De ontwerpvraag",
        "en": "The design question"
      },
      "body": {
        "nl": "Hoe laat je iemand vanuit een korte update zien waar de informatie vandaan komt en wat die praktisch kan betekenen?",
        "en": "How can a short update show where information comes from and what it could mean in practice?"
      }
    },
    {
      "title": {
        "nl": "Mijn bijdrage",
        "en": "My contribution"
      },
      "body": {
        "nl": "Ik ontwierp het overzicht, de opbouw van updates en de artikelpagina, inclusief ruimte voor bronnen en ervaringen van bewoners.",
        "en": "I designed the overview, update structure and article page, including space for sources and residents’ experiences."
      }
    }
  ],
  "decisions": [
    {
      "title": {
        "nl": "Onderwerp en locatie in het overzicht",
        "en": "Subject and location in the overview"
      },
      "body": {
        "nl": "Ik ordende updates rond onderwerpen en locaties. De artikelkaarten geven een korte introductie voordat iemand doorklikt naar de volledige uitleg.",
        "en": "I organised updates by subject and location. Article cards provide a short introduction before someone opens the full explanation."
      },
      "note": {
        "nl": "Eerst bepalen wat relevant is",
        "en": "First, decide what is relevant"
      },
      "image": {
        "src": "/projects/bayn-2026/articles-desktop.webp",
        "width": 1440,
        "height": 4764,
        "caption": {
          "nl": "Het overzicht met artikelkaarten",
          "en": "The overview with article cards"
        }
      }
    },
    {
      "title": {
        "nl": "Ruimte voor uitleg en ervaring",
        "en": "Room for explanation and experience"
      },
      "body": {
        "nl": "De artikelpagina combineert een inleiding met concrete voorbeelden, vergelijking en ervaringen van bewoners. Ik gebruikte daarvoor herkenbare tussenkoppen en losse contextvlakken.",
        "en": "The article page combines an introduction with concrete examples, comparison and residents’ experiences. I used distinct subheadings and separate context panels for those elements."
      },
      "note": {
        "nl": "Van het bericht naar de betekenis",
        "en": "From the update to its meaning"
      },
      "image": {
        "src": "/projects/bayn-2026/article-context.jpg",
        "width": 1440,
        "height": 1540,
        "caption": {
          "nl": "Voorbeelden en context in het artikel",
          "en": "Examples and context within the article"
        }
      }
    }
  ],
  "visual": {
    "title": {
      "nl": "Een visueel ritme voor updates en uitleg",
      "en": "A visual rhythm for updates and explanations"
    },
    "body": {
      "nl": "Inter geeft de koppen nadruk. Sana is opgenomen in het ontwerpsysteem voor de lopende tekst. Donkergroen markeert acties en koppen. Lichter groen groepeert korte contextblokken, terwijl beige en salie de achtergrond vormen voor langere inhoud.",
      "en": "Inter gives headings emphasis. Sana is specified in the design system for body text. Deep green marks actions and headings. Lighter green groups short context blocks, while beige and sage form the background for longer content."
    },
    "image": {
      "src": "/projects/bayn-2026/article-context.jpg",
      "width": 1440,
      "height": 1540,
      "caption": {
        "nl": "Groene contextvlakken tussen de artikeltekst",
        "en": "Green context panels within the article"
      }
    }
  },
  "flow": {
    "body": {
      "nl": "Het overzicht biedt een ingang naar een onderwerp. Het artikel toont vervolgens de introductie, voorbeelden en aanvullende context. De twee artikelbeelden zijn uitsneden uit dezelfde uitwerking, zodat de leesopbouw naast elkaar te bekijken is.",
      "en": "The overview provides a way into a subject. The article then presents an introduction, examples and supporting context. The two article images are excerpts from the same design, showing its reading structure side by side."
    },
    "images": [
      {
        "src": "/projects/bayn-2026/article-opening.jpg",
        "width": 1440,
        "height": 1540,
        "caption": {
          "nl": "De opening met titel en inleiding",
          "en": "The opening with title and introduction"
        }
      },
      {
        "src": "/projects/bayn-2026/article-context.jpg",
        "width": 1440,
        "height": 1540,
        "caption": {
          "nl": "De uitleg en voorbeelden verderop",
          "en": "The explanation and examples further down"
        }
      }
    ]
  },
  "responsive": {
    "body": {
      "nl": "De landing is uitgewerkt voor desktop, tablet en telefoon. Deze beelden tonen de ordening van updates en artikelen per formaat.",
      "en": "The landing was designed for desktop, tablet and phone. These screens show the arrangement of updates and articles at each size."
    },
    "images": [
      {
        "src": "/projects/bayn-2026/landing-desktop.webp",
        "width": 1440,
        "height": 4463,
        "caption": {
          "nl": "Landing op desktop",
          "en": "Landing on desktop"
        }
      },
      {
        "src": "/projects/bayn-2026/landing-tablet.webp",
        "width": 1000,
        "height": 7178,
        "caption": {
          "nl": "Landing op tablet",
          "en": "Landing on tablet"
        }
      },
      {
        "src": "/projects/bayn-2026/landing-mobile.webp",
        "width": 750,
        "height": 14922,
        "caption": {
          "nl": "Landing op telefoon",
          "en": "Landing on phone"
        }
      }
    ]
  },
  "outcome": {
    "nl": "Ik werkte de route van lokaal overzicht naar artikel uit. De volgende stap is iemand een concrete lokale vraag te geven en te laten zoeken naar het relevante bericht, de bron en een mogelijke vervolgstap. Daarnaast moet worden uitgewerkt wie berichten actualiseert en de bronnen controleert.",
    "en": "I developed the journey from a local overview to an article. The next step is to give someone a concrete local question and ask them to find the relevant update, its source and a possible next step. Responsibility for updating articles and checking sources also needs to be defined."
  }
};

export function BaynSignalExperience({ locale = "nl" }: { locale?: Locale }) {
  const system = {
    ...styleGuide,
    displayUse: locale === "en" ? "Headings for updates and articles" : "Koppen bij updates en artikelen",
    interfaceUse: locale === "en" ? "Body text and local context" : "Lopende tekst en lokale context",
  };
  return <ConceptCaseExperience story={story} system={system} locale={locale} />;
}
