"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "../i18n";

const copy = {
  nl: {
    title: "Vind een rustige plek in Medina",
    intro: "Stel dat je na het gebed nog een uur vrij hebt. Probeer in deze klikdemo een plek te vinden waar je even kunt zitten.",
    start: "Start de demo",
    steps: [
      { title: "Kies een stad", action: "Ontdek Medina" },
      { title: "Wat zoek je?", action: "Bekijk rustige plekken" },
      { title: "Een plek uit het ontwerp", action: "Open Quba Mosque Courtyard" },
    ],
    place: "In het ontwerp staat de binnenplaats van de Quba-moskee als suggestie voor een bezoek buiten de drukke uren.",
    back: "Vorige stap",
    restart: "Opnieuw proberen",
    feedbackTitle: "Wat hielp je kiezen?",
    label: "Wat was duidelijk en welke informatie miste je?",
    send: "Open feedback in je mailapp",
    sendHint: "Je kunt je bericht daar bekijken en zelf versturen.",
    subject: "Feedback op de Tareeqi-demo",
  },
  en: {
    title: "Find a quiet spot in Medina",
    intro: "Imagine you have an hour free after prayer. Try using this clickable demo to find somewhere to sit for a while.",
    start: "Start the demo",
    steps: [
      { title: "Choose a city", action: "Explore Medina" },
      { title: "What are you looking for?", action: "See quiet spots" },
      { title: "A place from the design", action: "Open Quba Mosque Courtyard" },
    ],
    place: "The design suggests the courtyard at Quba Mosque for a visit outside busy hours.",
    back: "Previous step",
    restart: "Try again",
    feedbackTitle: "What helped you choose?",
    label: "What was clear, and what information was missing?",
    send: "Open feedback in your email app",
    sendHint: "You can review and send the message there.",
    subject: "Feedback on the Tareeqi demo",
  },
} as const;

export function TareeqiDemo({ locale, mapImage }: { locale: Locale; mapImage: string }) {
  const [step, setStep] = useState(-1);
  const [feedback, setFeedback] = useState("");
  const text = copy[locale];
  const current = text.steps[step];
  const finished = step === text.steps.length;
  const imageDetail = step === 0 ? "city" : step === 1 ? "map" : "places";
  const mailto = `mailto:dhr_abdelrahman@outlook.com?subject=${encodeURIComponent(text.subject)}&body=${encodeURIComponent(feedback.trim())}`;

  return (
    <section className="tc-tareeqi-flow tc-tareeqi-demo" id="case-outcome" aria-labelledby="tareeqi-demo-title">
      <h2 id="tareeqi-demo-title">{text.title}</h2>
      <p>{text.intro}</p>
      {step < 0 ? (
        <button type="button" className="tc-tareeqi-action" onClick={() => setStep(0)}>{text.start}</button>
      ) : (
        <>
          <div className="tc-tareeqi-demo-stage" aria-live="polite">
            <h3>{current?.title ?? "Quba Mosque Courtyard"}</h3>
            <div className={`tc-tareeqi-detail tc-tareeqi-detail-${imageDetail}`}>
              <Image src={mapImage} alt="" width={1500} height={5278} sizes="(max-width: 760px) 94vw, 48rem" />
            </div>
            {current ? (
              <button type="button" className="tc-tareeqi-action" onClick={() => setStep(step + 1)}>{current.action}</button>
            ) : <p>{text.place}</p>}
          </div>
          <div className="tc-tareeqi-demo-nav">
            <button type="button" onClick={() => setStep(step - 1)}>{text.back}</button>
            {finished && <button type="button" onClick={() => setStep(0)}>{text.restart}</button>}
          </div>
        </>
      )}
      {finished && (
        <div className="tc-tareeqi-feedback">
          <h3>{text.feedbackTitle}</h3>
          <label htmlFor="tareeqi-feedback">{text.label}</label>
          <textarea id="tareeqi-feedback" rows={4} maxLength={1200} value={feedback} onChange={(event) => setFeedback(event.target.value)} />
          {feedback.trim() && <a className="tc-tareeqi-action" href={mailto}>{text.send}</a>}
          <p>{text.sendHint}</p>
        </div>
      )}
    </section>
  );
}
