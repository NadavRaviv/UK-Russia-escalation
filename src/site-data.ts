export type SiteEvent = {
  id: number;
  date: string;
  side: "uk" | "ru" | "ot";
  band: number;
  domain: number;
};

export type RecordCounts = {
  total: number;
  uk: number;
  ru: number;
  ot: number;
  bands: [number, number, number, number];
};

declare global {
  interface Window {
    UKRU?: { events: SiteEvent[] };
  }
}

export function readEvents(): SiteEvent[] {
  const events = window.UKRU?.events;
  return Array.isArray(events) ? events : [];
}

export function countRecord(events: SiteEvent[]): RecordCounts {
  const bands: [number, number, number, number] = [0, 0, 0, 0];
  let uk = 0;
  let ru = 0;
  let ot = 0;
  for (const event of events) {
    if (event.side === "uk") uk += 1;
    else if (event.side === "ru") ru += 1;
    else ot += 1;
    const band = event.band;
    if (band >= 1 && band <= 4) bands[band - 1] += 1;
  }
  return { total: events.length, uk, ru, ot, bands };
}

export function readLang(): "en" | "he" {
  const htmlLang = document.documentElement.lang;
  if (htmlLang === "he" || htmlLang === "en") return htmlLang;
  try {
    const stored = localStorage.getItem("uk-ru-lang");
    if (stored === "he" || stored === "en") return stored;
  } catch {
    /* private mode */
  }
  return "en";
}
