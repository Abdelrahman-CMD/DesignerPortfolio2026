import { contactEmail, contactMailto } from "./contact";
// Gedeelde, gecontroleerde inhoud voor de Nederlandse en Engelse cv-pagina.

export type CvTekst = { nl: string; en: string };

export type CvRol = {
  periode: CvTekst;
  locatie: string;
  titel: CvTekst;
  organisatie: CvTekst;
  tekst: CvTekst;
  punten: CvTekst[];
  eerder?: { periode: CvTekst; rol: CvTekst };
  resultaat?: { label: CvTekst; tekst: CvTekst };
  verwijzing?: { label: CvTekst; tekst: CvTekst; link: CvTekst; href: string };
};

export type CvGroep = { titel: CvTekst; items: CvTekst[] };

export const cvContact = {
  "eyebrow": {
    "nl": "07 · Contact",
    "en": "07 · Contact"
  },
  "status": {
    "nl": "Open voor contact",
    "en": "Open to connecting"
  },
  "titel": {
    "nl": "Open voor een *gesprek*.",
    "en": "Open to a *conversation*."
  },
  "rijen": [
    {
      "label": {
        "nl": "E-mail",
        "en": "Email"
      },
      "waarde": contactEmail,
      "href": contactMailto
    },
    {
      "label": {
        "nl": "LinkedIn",
        "en": "LinkedIn"
      },
      "waarde": "Abdelrahman Ahmed",
      "href": "https://www.linkedin.com/in/abdelrahman-ahmed-30896964/"
    }
  ],
  "download": {
    "nl": "Download CV (PDF)",
    "en": "Download CV (PDF)"
  }
};

export const cvErvaring = {
  "eyebrow": {
    "nl": "02 · Werkervaring",
    "en": "02 · Experience"
  },
  "titel": {
    "nl": "*Werkervaring*.",
    "en": "*Experience*."
  },
  "intro": {
    "nl": "Van de winkelvloer naar operationele aansturing, met daarnaast ervaring in digitale ontwerpteams. Hieronder staan mijn functies van recent naar ouder.",
    "en": "From the shop floor to operational leadership, alongside experience in digital design teams. Roles are listed from most recent to oldest."
  }
};

export const cvFooter = {
  "regel": {
    "nl": "Bedankt voor het lezen.",
    "en": "Thank you for reading."
  },
  "meta": {
    "nl": "© 2026 Abdelrahman Ahmed · Curriculum Vitae",
    "en": "© 2026 Abdelrahman Ahmed · Curriculum Vitae"
  }
};

export const cvHero = {
  "kicker": {
    "nl": "Amsterdam · Designer en operationeel leider",
    "en": "Amsterdam · Designer & operations leader"
  },
  "titel": {
    "nl": "Designer met *operationele ervaring*.",
    "en": "Designer with *operational experience*."
  },
  "lead": {
    "nl": "Ik vertaal gedrag, processen en data naar praktische, gebruikersgerichte oplossingen. Met een bachelor Communicatie en Multimedia Design en retailervaring sinds 2009 combineer ik ontwerpdenken met operationele aansturing. Ik zoek een rol waarin digitaal, mensen en organisatie samenkomen.",
    "en": "I translate behaviour, processes and data into practical, user-centred solutions. With a BSc in Communication & Multimedia Design and retail experience since 2009, I combine design thinking with operational leadership. I am looking for a role where digital work, people and organisation come together."
  },
  "feiten": [
    {
      "label": {
        "nl": "Achtergrond",
        "en": "Background"
      },
      "waarde": {
        "nl": "BSc CMD",
        "en": "BSc CMD"
      },
      "sub": {
        "nl": "Hogeschool van Amsterdam",
        "en": "Amsterdam University of Applied Sciences"
      }
    },
    {
      "label": {
        "nl": "Ervaring",
        "en": "Experience"
      },
      "waarde": {
        "nl": "Retail sinds 2009",
        "en": "Retail since 2009"
      },
      "sub": {
        "nl": "Doorgegroeid tot management-niveau",
        "en": "Progressed to management level"
      }
    }
  ]
};

export const cvOpleiding = {
  "eyebrow": {
    "nl": "03 · Opleiding",
    "en": "03 · Education"
  },
  "titel": {
    "nl": "*Opleiding*.",
    "en": "*Education*."
  }
};

export const cvOver = {
  "eyebrow": {
    "nl": "01 · Over",
    "en": "01 · About"
  },
  "titel": {
    "nl": "Twee disciplines, *één persoon*.",
    "en": "Two disciplines, *one person*."
  },
  "alineas": [
    {
      "nl": "Ik werk gestructureerd, schakel snel in veranderende omgevingen en haal energie uit het begeleiden van collega’s. Op de werkvloer en in digitale projecten zoek ik naar oplossingen die het werk eenvoudiger maken.",
      "en": "I work in a structured way, adapt quickly to changing situations and enjoy supporting colleagues. On the shop floor and in digital projects, I look for solutions that make work simpler."
    },
    {
      "nl": "Bij ontwerp verbind ik gebruikersbehoeften, structuur en interface. AI ondersteunt mijn ontwerp en uitvoering; ik bepaal de richting en beoordeel het resultaat.",
      "en": "In design, I connect user needs, structure and interface. AI supports my design and execution; I set the direction and assess the result."
    }
  ],
  "portret": {
    "nl": "Portret van Abdelrahman Ahmed aan zijn werkbureau",
    "en": "Portrait of Abdelrahman Ahmed at his desk"
  },
  "interesses": [
    {
      "nl": "Lezen",
      "en": "Reading"
    },
    {
      "nl": "Reizen",
      "en": "Travel"
    },
    {
      "nl": "Designen",
      "en": "Design"
    },
    {
      "nl": "Koffie",
      "en": "Coffee"
    },
    {
      "nl": "Tech",
      "en": "Tech"
    }
  ],
  "details": [
    {
      "label": {
        "nl": "Naam",
        "en": "Name"
      },
      "waarde": {
        "nl": "Abdelrahman Ahmed",
        "en": "Abdelrahman Ahmed"
      }
    },
    {
      "label": {
        "nl": "Locatie",
        "en": "Location"
      },
      "waarde": {
        "nl": "Amsterdam",
        "en": "Amsterdam"
      }
    }
  ],
  "talenLabel": {
    "nl": "Talen",
    "en": "Languages"
  },
  "talen": [
    {
      "taal": {
        "nl": "Nederlands",
        "en": "Dutch"
      },
      "niveau": {
        "nl": "Native",
        "en": "Native"
      }
    },
    {
      "taal": {
        "nl": "Arabisch",
        "en": "Arabic"
      },
      "niveau": {
        "nl": "Native",
        "en": "Native"
      }
    },
    {
      "taal": {
        "nl": "Engels",
        "en": "English"
      },
      "niveau": {
        "nl": "Vloeiend",
        "en": "Fluent"
      }
    }
  ]
};

export const cvRollen : CvRol[] = [
  {
    "periode": {
      "nl": "Sep 2023 · Heden",
      "en": "Sep 2023 · Present"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "Assistent *Filiaalmanager*",
      "en": "Assistant *Store Manager*"
    },
    "organisatie": {
      "nl": "Jumbo Supermarkten",
      "en": "Jumbo Supermarkten"
    },
    "tekst": {
      "nl": "Mede-eindverantwoordelijk voor de dagelijkse operatie van een high-volume vestiging in Amsterdam. Ik combineer operationele leiding, commerciële sturing en het begeleiden van medewerkers.",
      "en": "Jointly responsible for the daily operation of a high-volume store in Amsterdam, combining operational leadership, commercial steering and staff development."
    },
    "punten": [
      {
        "nl": "Aansturen van 25+ medewerkers en meerdere teamleiders.",
        "en": "Leading 25+ staff and several team leaders."
      },
      {
        "nl": "Sturen op omzet, derving, personeelskosten en productiviteit.",
        "en": "Steering revenue, shrinkage, labour costs and productivity."
      },
      {
        "nl": "Verkoopcijfers en klantgedrag analyseren; personeelsinzet en processen daarop afstemmen.",
        "en": "Analysing sales and customer behaviour; adjusting staffing and processes accordingly."
      }
    ]
  },
  {
    "periode": {
      "nl": "2022 · 2023",
      "en": "2022 · 2023"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "Specialist *Proces*",
      "en": "Specialist *Process*"
    },
    "organisatie": {
      "nl": "Jumbo Supermarkten",
      "en": "Jumbo Supermarkten"
    },
    "tekst": {
      "nl": "Beheerde de wekelijks terugkerende winkelprocessen en hield de winkelindeling en het assortiment operationeel actueel.",
      "en": "Managed weekly store processes and kept the store layout and assortment operationally up to date."
    },
    "punten": [
      {
        "nl": "Schaplocaties, productmutaties, toevoegingen en verwijderingen bijhouden.",
        "en": "Maintaining shelf locations, product changes, additions and removals."
      },
      {
        "nl": "Lege vakken analyseren en oorzaken verhelpen; assortiment en bestelvolumes bijsturen.",
        "en": "Analysing empty shelves and resolving causes; adjusting assortment and order volumes."
      }
    ]
  },
  {
    "periode": {
      "nl": "Sep 2021 · Jul 2022",
      "en": "Sep 2021 · Jul 2022"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "Junior *UI/UX Designer*",
      "en": "Junior *UI/UX Designer*"
    },
    "organisatie": {
      "nl": "The Brink Agency",
      "en": "The Brink Agency"
    },
    "tekst": {
      "nl": "Ontwierp interfaces voor web- en mobiele applicaties binnen een agency-omgeving, in samenwerking met externe stakeholders.",
      "en": "Designed interfaces for web and mobile applications in an agency environment, working with external stakeholders."
    },
    "punten": [
      {
        "nl": "Gebruikersbehoeften vertalen naar wireframes en visuele ontwerpen; itereren op feedback.",
        "en": "Translating user needs into wireframes and visual designs; iterating on feedback."
      },
      {
        "nl": "Werk voor onder andere ABwerkt.nl en Lento.eu. Afstudeerproject: onboardingtool voor personeel.",
        "en": "Work for ABwerkt.nl and Lento.eu, among others. Graduation project: a staff onboarding tool."
      }
    ]
  },
  {
    "periode": {
      "nl": "Okt 2017 · 2022",
      "en": "Oct 2017 · 2022"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "Assistent *Teamleider*",
      "en": "Assistant *Team Leader*"
    },
    "organisatie": {
      "nl": "Jumbo Supermarkten",
      "en": "Jumbo Supermarkten"
    },
    "tekst": {
      "nl": "Stuurde teams aan op de werkvloer naast mijn studie, met verantwoordelijkheid voor de dagelijkse operatie, medewerkersbegeleiding en commerciële prestaties.",
      "en": "Led shop-floor teams alongside my studies, with responsibility for daily operations, staff guidance and commercial performance."
    },
    "punten": []
  },
  {
    "periode": {
      "nl": "Feb 2020 · Apr 2020",
      "en": "Feb 2020 · Apr 2020"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "Junior *Visual Designer*",
      "en": "Junior *Visual Designer*"
    },
    "organisatie": {
      "nl": "Meute",
      "en": "Meute"
    },
    "tekst": {
      "nl": "Ontwierp visuele content voor sociale media en een landingspagina voor de overheidscampagne Nederland Vaccineert. Verwerkte feedback in reviews met stakeholders.",
      "en": "Designed social media content and a landing page for the government campaign Nederland Vaccineert. Incorporated stakeholder feedback through reviews."
    },
    "punten": []
  },
  {
    "periode": {
      "nl": "Jan 2013 · Aug 2017",
      "en": "Jan 2013 · Aug 2017"
    },
    "locatie": "Amsterdam",
    "eerder": {
      "periode": {
        "nl": "Okt 2009 · Jan 2013",
        "en": "Oct 2009 · Jan 2013"
      },
      "rol": {
        "nl": "Vulploegmedewerker",
        "en": "Stock Replenishment Associate"
      }
    },
    "titel": {
      "nl": "Assistent *Teamleider*",
      "en": "Assistant *Team Leader*"
    },
    "organisatie": {
      "nl": "Albert Heijn · 8 jaar",
      "en": "Albert Heijn · 8 years"
    },
    "tekst": {
      "nl": "Groeide door naar Assistent Teamleider binnen vers- en DKW-afdelingen. Stuurde teams aan, begeleidde medewerkers en bewaakte de dagelijkse operatie en kwaliteit.",
      "en": "Progressed to Assistant Team Leader across fresh and packaged-goods departments. Led teams, coached staff and monitored daily operations and quality."
    },
    "punten": []
  }
];

export const cvStudies : CvRol[] = [
  {
    "periode": {
      "nl": "Sep 2018 · Jun 2022",
      "en": "Sep 2018 · Jun 2022"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "Bachelor of Science · *CMD*",
      "en": "Bachelor of Science · *CMD*"
    },
    "organisatie": {
      "nl": "Hogeschool van Amsterdam",
      "en": "Hogeschool van Amsterdam"
    },
    "tekst": {
      "nl": "Diploma behaald. Gebruikersgericht ontwerp en digitale interfaces.",
      "en": "Degree completed. User-centred design and digital interfaces."
    },
    "punten": []
  },
  {
    "periode": {
      "nl": "Sep 2011 · Jun 2014",
      "en": "Sep 2011 · Jun 2014"
    },
    "locatie": "Amsterdam",
    "titel": {
      "nl": "MBO 4 · *Manager Transport en Logistiek*",
      "en": "MBO 4 · *Transport & Logistics Manager*"
    },
    "organisatie": {
      "nl": "ROC Amsterdam",
      "en": "ROC Amsterdam"
    },
    "tekst": {
      "nl": "Processen, planning en operationele coördinatie.",
      "en": "Processes, planning and operational coordination."
    },
    "punten": []
  }
];

export const cvToolGroepen : CvGroep[] = [
  {
    "titel": {
      "nl": "Design en digitale tools",
      "en": "Design & digital tools"
    },
    "items": [
      {
        "nl": "Figma",
        "en": "Figma"
      },
      {
        "nl": "Framer",
        "en": "Framer"
      },
      {
        "nl": "Adobe Creative Suite",
        "en": "Adobe Creative Suite"
      }
    ]
  },
  {
    "titel": {
      "nl": "Analyse en kantoor",
      "en": "Analysis & office"
    },
    "items": [
      {
        "nl": "Microsoft Office",
        "en": "Microsoft Office"
      },
      {
        "nl": "KPI-dashboards",
        "en": "KPI-dashboards"
      }
    ]
  }
];

export const cvTools = {
  "eyebrow": {
    "nl": "05 · Tools en systemen",
    "en": "05 · Tools & systems"
  },
  "titel": {
    "nl": "Wat ik *gebruik*.",
    "en": "What I *use*."
  }
};

export const cvVaardigheden = {
  "eyebrow": {
    "nl": "04 · Vaardigheden",
    "en": "04 · Skills"
  },
  "titel": {
    "nl": "Wat ik *meeneem*.",
    "en": "What I *bring*."
  }
};

export const cvVaardigheidsGroepen : CvGroep[] = [
  {
    "titel": {
      "nl": "Design en digitaal",
      "en": "Design & digital"
    },
    "items": [
      {
        "nl": "UX/UI-design",
        "en": "UX/UI design"
      },
      {
        "nl": "Wireframing en prototyping",
        "en": "Wireframing and prototyping"
      },
      {
        "nl": "User flows en gebruikerstesten",
        "en": "User flows and user testing"
      },
      {
        "nl": "Stakeholdercommunicatie",
        "en": "Stakeholder communication"
      }
    ]
  },
  {
    "titel": {
      "nl": "Management en leiderschap",
      "en": "Management & leadership"
    },
    "items": [
      {
        "nl": "Teamleiding en coaching",
        "en": "Team leadership and coaching"
      },
      {
        "nl": "Operationele aansturing",
        "en": "Operational management"
      },
      {
        "nl": "Planning en organisatie",
        "en": "Planning and organisation"
      },
      {
        "nl": "Besluitvorming onder druk",
        "en": "Decision-making under pressure"
      }
    ]
  },
  {
    "titel": {
      "nl": "Analyse en proces",
      "en": "Analysis & process"
    },
    "items": [
      {
        "nl": "Data-analyse en KPI-sturing",
        "en": "Data analysis and KPI steering"
      },
      {
        "nl": "Procesoptimalisatie",
        "en": "Process optimisation"
      },
      {
        "nl": "Klantgedrag analyseren",
        "en": "Analysing customer behaviour"
      },
      {
        "nl": "Kwaliteitsbewaking",
        "en": "Quality control"
      }
    ]
  }
];

export const cvZoek = {
  "eyebrow": {
    "nl": "06 · Op zoek naar",
    "en": "06 · Looking for"
  },
  "titel": {
    "nl": "Wat ik *zoek*.",
    "en": "What I am *looking for*."
  },
  "intro": {
    "nl": "Een rol waarin ontwerpdenken, mensen en operationeel inzicht elkaar versterken.",
    "en": "A role where design thinking, people and operational insight strengthen each other."
  },
  "items": [
    {
      "label": {
        "nl": "Type rol",
        "en": "Type of role"
      },
      "titel": {
        "nl": "Snijvlak digitaal en organisatie",
        "en": "Digital meets organisation"
      },
      "tekst": {
        "nl": "Een hybride rol waar ontwerpdenken en operationeel inzicht samenkomen. Bij organisaties die waarde zien in de combinatie van denken en doen.",
        "en": "A hybrid role where design thinking and operational insight come together. At organisations that value the combination of thinking and doing."
      }
    },
    {
      "label": {
        "nl": "Blijven leren",
        "en": "Keep learning"
      },
      "titel": {
        "nl": "Ook buiten mijn expertise",
        "en": "Beyond my expertise"
      },
      "tekst": {
        "nl": "Als een rol daarom vraagt, doe ik gericht nieuwe kennis en vaardigheden op, ook buiten mijn huidige expertise.",
        "en": "When a role calls for it, I actively acquire new knowledge and skills, including outside my current expertise."
      }
    },
    {
      "label": {
        "nl": "Wat ik meebreng",
        "en": "What I bring"
      },
      "titel": {
        "nl": "Mensen en proces",
        "en": "People and process"
      },
      "tekst": {
        "nl": "Een gestructureerde aanpak, sterke communicatie, en oog voor de mensen om me heen. Ik krijg energie van het begeleiden van collega's in hun ontwikkeling en het bouwen van teams die elkaar versterken.",
        "en": "A structured approach, strong communication, and an eye for the people around me. I gain energy from guiding colleagues in their development and building teams that strengthen each other."
      }
    }
  ]
};
