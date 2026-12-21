"use client";

import { useState } from "react";
import type { Locale } from "../i18n";
import styles from "./PortfolioDemos.module.css";

const inboxCopy = {
  nl: {
    title: "De formulierkeuze in de inbox",
    caption: "Voorbeeldweergave met fictieve berichten.",
    subject: "Onderwerp",
    messages: [
      { subject: "Ik zoek personeel", body: "Een werkgever vraagt naar de mogelijkheden om personeel in te huren." },
      { subject: "Ik zoek werk", body: "Een kandidaat vraagt naar beschikbare functies." },
    ],
  },
  en: {
    title: "The form choice in the inbox",
    caption: "Illustrative inbox with fictional messages. The original form labels are in Dutch.",
    subject: "Subject",
    messages: [
      { subject: "Ik zoek personeel", body: "An employer asks about hiring staff." },
      { subject: "Ik zoek werk", body: "A candidate asks about available roles." },
    ],
  },
} as const;

export function AtotzInboxExample({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0);
  const t = inboxCopy[locale];

  return (
    <section className={styles.inbox} id="atotz-inbox" aria-labelledby="atotz-inbox-title">
      <div className={styles.inboxHeader}>
        <h3 id="atotz-inbox-title">{t.title}</h3>
        <p>{t.caption}</p>
      </div>
      <div className={styles.inboxBody}>
        <div className={styles.inboxList}>
          {t.messages.map((message, index) => <button key={message.subject} type="button" lang="nl"
            aria-pressed={selected === index} aria-controls="atotz-message"
            onClick={() => setSelected(index)}>{message.subject}</button>)}
        </div>
        <div className={styles.mail} id="atotz-message" aria-live="polite">
          <small>{t.subject}</small>
          <div lang="nl"><strong>{t.messages[selected].subject}</strong></div>
          <p>{t.messages[selected].body}</p>
        </div>
      </div>
    </section>
  );
}
