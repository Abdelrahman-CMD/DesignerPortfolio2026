"use client";

import { contactMailto } from "../data/contact";
import Image from "next/image";
import Landmark from "lucide-react/icons/landmark";
import Trees from "lucide-react/icons/trees";
import Bookmark from "lucide-react/icons/bookmark";
import { useRef, useState } from "react";
import type { Locale } from "../i18n";
import styles from "./PortfolioDemos.module.css";

const categories = ["quiet", "family", "heritage"] as const;
type Category = typeof categories[number];
type City = "medina" | "mecca";
type Place = {
  id: string;
  city: City;
  name: string | Record<Locale, string>;
  tags: Category[];
  position: [number, number];
  photo?: string;
};

const places: Place[] = [
  { id: "quba", city: "medina", name: "Quba Mosque Courtyard", tags: ["quiet", "heritage"], position: [46, 63], photo: "courtyard" },
  { id: "palms", city: "medina", name: "Date Palm Shaded Courtyard", tags: ["family"], position: [69, 32], photo: "palms" },
  { id: "garden", city: "mecca", name: "Al-Faisaliyah Family Garden", tags: ["quiet", "family"], position: [44, 37], photo: "garden" },
  { id: "mosque", city: "mecca", name: "Sheikh Abdullah Bin Sarhan Mosque", tags: ["heritage"], position: [72, 39], photo: "mosque" },
  { id: "walk", city: "mecca", name: { nl: "Voorbeeldroute door de oude stad", en: "Sample old town walk" }, tags: ["heritage"], position: [72, 67] },
];

const labels = {
  nl: {
    chooseCity: "Kies de stad die je wilt ontdekken", cityIntro: "Selecteer Mekka of Medina om de kaart te openen.", discover: "Ontdek de kaart. Kijk verder.",
    discoverIntro: "Verken plekken buiten de bekende bezienswaardigheden. Zoek op naam of kies wat je op dit moment nodig hebt.", details: "Bekijk de plek", close: "Sluit voorbeeld",
    explore: "Verken de plekken", mecca: "Mekka", medina: "Medina", search: "Zoek op naam of trefwoord",
    filters: "Filter op wat je zoekt", quiet: "Rustige plekken", family: "Met kinderen", heritage: "Erfgoed",
    results: "Plekken", saved: "Bewaard", list: "Lijst", map: "Kaart",
    mapNote: "Schematische kaart · voorbeeldposities", demo: "Demogegevens en illustratieve foto’s.",
    empty: "Geen plekken gevonden met deze selectie.", reset: "Wis zoekterm en filters",
    emptySaved: "Je hebt nog geen plekken bewaard.", browse: "Bekijk alle plekken",
    back: "Terug naar overzicht", save: "Bewaar plek", remove: "Verwijder uit bewaard",
    source: "Herkomst", design: "Voorbeeldvermelding uit het Figma-ontwerp. De locatiegegevens en aanbeveling zijn onbevestigd.",
    sample: "Fictieve plek voor de demo. Er is geen bron gekoppeld.",
    feedback: "Deel je feedback", prompt: "Wat hielp je kiezen en welke informatie miste je?",
    send: "Open bericht in je mailapp", subject: "Feedback op de Tareeqi-demo",
  },
  en: {
    chooseCity: "Start your journey by selecting a city", cityIntro: "Choose Makkah or Medina to open the map.", discover: "Discover the map. Travel deeper.",
    discoverIntro: "Go beyond the familiar landmarks. Search by name or narrow the map by what you need right now.", details: "View place details", close: "Close preview",
    explore: "Explore the places", mecca: "Makkah", medina: "Medina", search: "Search by name or keyword",
    filters: "Filter by what you need", quiet: "Quiet places", family: "With children", heritage: "Heritage",
    results: "Places", saved: "Saved", list: "List", map: "Map",
    mapNote: "Schematic map · sample positions", demo: "Sample data and illustrative photos.",
    empty: "No places match this selection.", reset: "Clear search and filters",
    emptySaved: "You haven’t saved any places yet.", browse: "Browse all places",
    back: "Back to overview", save: "Save place", remove: "Remove from saved",
    source: "Source", design: "Sample listing from the Figma design. Location details and the recommendation are unverified.",
    sample: "Fictional place for the demo. No source is attached.",
    feedback: "Share feedback", prompt: "What helped you choose, and what information was missing?",
    send: "Open message in your email app", subject: "Feedback on the Tareeqi demo",
  },
} as const;

export function TareeqiDemo({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const [city, setCity] = useState<City>("medina");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Category[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [view, setView] = useState<"list" | "map">("map");
  const [mapSelection, setMapSelection] = useState<string | null>(null);
  const [selected, setSelected] = useState<Place | null>(null);
  const [feedback, setFeedback] = useState("");
  const mapHeading = useRef<HTMLHeadingElement>(null);
  const detail = useRef<HTMLElement>(null);
  const overview = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const placeName = (place: Place) => typeof place.name === "string" ? place.name : place.name[locale];

  const results = places.filter((place) => {
    if (savedOnly) return saved.includes(place.id);
    const searchable = [placeName(place), ...place.tags.map((tag) => t[tag])].join(" ").toLocaleLowerCase(locale);
    return place.city === city && filters.every((tag) => place.tags.includes(tag))
      && searchable.includes(query.trim().toLocaleLowerCase(locale));
  });

  const preview = results.find((place) => place.id === mapSelection);

  function open(place: Place, button: HTMLButtonElement) {
    trigger.current = button;
    setSelected(place);
    requestAnimationFrame(() => detail.current?.focus());
  }

  function back() {
    setSelected(null);
    requestAnimationFrame(() => {
      if (trigger.current?.isConnected && trigger.current.getClientRects().length) trigger.current.focus();
      else overview.current?.focus();
    });
  }

  return (
    <div className={styles.demo}>
      <div className={styles.bar}>
        <Image src="/projects/tareeqi-2026/logo.webp" alt="Tareeqi" width={112} height={38} />
        <span>{t.demo}</span>
      </div>
      <div hidden={!!selected} ref={overview} tabIndex={-1}>
        <section className={styles.cities} aria-labelledby="tareeqi-cities">
          <h3 id="tareeqi-cities">{t.chooseCity}</h3>
          <p>{t.cityIntro}</p>
          <div className={styles.cityGrid}>
            {(["mecca", "medina"] as const).map((option) => (
              <button type="button" key={option} aria-pressed={city === option && !savedOnly} onClick={() => {
                setCity(option);
                setMapSelection(null);
                setSavedOnly(false);
                setQuery("");
                setFilters([]);
                setView("map");
                mapHeading.current?.focus();
              }}>
                <Image src={`/projects/tareeqi-2026/demo/${option}.webp`} alt="" fill sizes="(max-width: 760px) 45vw, 50vw" />
                <Image className={styles.cityStroke} src={`/projects/tareeqi-2026/demo/${option}-stroke.webp`} alt="" fill sizes="(max-width: 760px) 45vw, 50vw" />
                <span>{t[option]}</span>
              </button>
            ))}
          </div>
        </section>
        <h3 className={styles.mapHeading} ref={mapHeading} tabIndex={-1}>{t.discover}</h3>
        <p className={styles.mapIntro}>{t.discoverIntro}</p>
        <div className={styles.controls} data-map={results.length > 0 && !savedOnly && view === "map"}>
          <div className={styles.switches}>
            <button type="button" aria-pressed={!savedOnly} onClick={() => setSavedOnly(false)}>{t.results}</button>
            <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(true)}>{t.saved} ({saved.length})</button>
          </div>
          {!savedOnly && <>
            <div className={styles.inputs}>
              <label>{t.search}<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
            </div>
            <fieldset className={styles.filterPanel}>
              <legend>{t.filters}</legend>
              <div className={styles.switches}>
                {categories.map((tag) => <button key={tag} type="button" aria-pressed={filters.includes(tag)}
                  onClick={() => setFilters((current) => current.includes(tag) ? current.filter((value) => value !== tag) : [...current, tag])}>{t[tag]}</button>)}
              </div>
            </fieldset>
          </>}
          <div className={styles.resultsBar}>
            <output aria-live="polite">{t[savedOnly ? "saved" : "results"]} ({results.length})</output>
            {!savedOnly && results.length > 0 && <div className={`${styles.switches} ${styles.viewSwitch}`}>
              <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>{t.list}</button>
              <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")}>{t.map}</button>
            </div>}
          </div>
        </div>
        {results.length === 0 ? <div className={styles.empty}>
          <p>{savedOnly ? t.emptySaved : t.empty}</p>
          <button type="button" onClick={() => {
            if (savedOnly) setSavedOnly(false);
            else { setQuery(""); setFilters([]); }
            requestAnimationFrame(() => overview.current?.focus());
          }}>{savedOnly ? t.browse : t.reset}</button>
        </div> : <div className={styles.explorer} data-view={savedOnly ? "saved" : view}>
          <div className={styles.placeShelf}>
          <h4>{t.explore}</h4>
          <ul className={styles.places}>
            {results.map((place) => <li key={place.id}>
              <button type="button" onClick={(event) => open(place, event.currentTarget)}>
                {place.photo && <Image src={`/projects/tareeqi-2026/demo/${place.photo}.jpg`} alt="" width={360} height={230} sizes="(max-width: 600px) 65vw, 320px" />}
                <span><strong>{placeName(place)}</strong><small>{t[place.city]} · {place.tags.map((tag) => t[tag]).join(" · ")}</small></span>
                {saved.includes(place.id) && <Bookmark className={styles.bookmark} aria-hidden="true" size={17} />}
              </button>
            </li>)}
          </ul>
          </div>
          {!savedOnly && <div className={styles.map}>
            <span className={styles.mapCity} aria-hidden="true">{t[city]}</span>
            {results.map((place) => <button className={styles.pin} key={place.id} id={`tareeqi-pin-${place.id}`} type="button" aria-label={placeName(place)}
              aria-pressed={preview?.id === place.id}
              style={{ left: `${place.position[0]}%`, top: `${place.position[1]}%` }}
              onClick={() => setMapSelection((current) => current === place.id ? null : place.id)}>
              {place.tags.includes("heritage") ? <Landmark size={19} aria-hidden="true" /> : <Trees size={19} aria-hidden="true" />}
            </button>)}
            {preview && <article className={styles.mapPreview} aria-label={placeName(preview)}>
              {preview.photo && <Image src={`/projects/tareeqi-2026/demo/${preview.photo}.jpg`} alt="" width={240} height={155} sizes="240px" />}
              <button className={styles.previewClose} type="button" aria-label={t.close} onClick={() => {
                setMapSelection(null);
                document.getElementById(`tareeqi-pin-${preview.id}`)?.focus();
              }}>×</button>
              <strong>{placeName(preview)}</strong>
              <button type="button" onClick={(event) => open(preview, event.currentTarget)}>{t.details} →</button>
            </article>}
            <small>{t.mapNote}</small>
          </div>}
        </div>}
      </div>
      {selected && <section className={styles.detail} ref={detail} tabIndex={-1} aria-label={placeName(selected)}>
        <button type="button" onClick={back}>← {t.back}</button>
        {selected.photo && <Image src={`/projects/tareeqi-2026/demo/${selected.photo}.jpg`} alt="" width={779} height={519} sizes="(max-width: 720px) 90vw, 600px" />}
        <small>{t[selected.city]} · {selected.tags.map((tag) => t[tag]).join(" · ")}</small>
        <h3>{placeName(selected)}</h3>
        <p><strong>{t.source}</strong><br />{selected.photo ? t.design : t.sample}</p>
        <button type="button" onClick={() => setSaved((current) => current.includes(selected.id)
          ? current.filter((id) => id !== selected.id) : [...current, selected.id])}>{saved.includes(selected.id) ? t.remove : t.save}</button>
      </section>}
      <details className={styles.feedback}>
        <summary>{t.feedback}</summary>
        <label>{t.prompt}<textarea rows={3} maxLength={1200} value={feedback} onChange={(event) => setFeedback(event.target.value)} /></label>
        {feedback.trim() && <a href={`${contactMailto}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(feedback.trim())}`}>{t.send}</a>}
      </details>
    </div>
  );
}
