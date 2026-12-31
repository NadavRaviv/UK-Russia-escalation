import { useEffect, useState } from "react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Tooltip } from "../components/ui/tooltip";
import CountUp from "./react-bits/CountUp/CountUp";
import { countRecord, readEvents, readLang, type RecordCounts } from "./site-data";

type Page = "home" | "timeline" | "plot" | "ladder";

const COPY = {
  en: {
    title: "The record, counted",
    home: "Counts from the same 80 dated events. This page still holds none of the rows.",
    timeline: "Counts from the rows on this page. The list, bands, domains and plot stay as they are.",
    plot: "Counts from the same record as the plot. Each dot is still one logged event.",
    ladder: "Counts from the same dated record the ladder places on its rungs.",
    events: "Dated events",
    uk: "British or western",
    ru: "Russian",
    ot: "Third-party",
    bands: "Bands",
    bandNames: [
      "Britain not named",
      "Britain named, routine",
      "A consequence is stated",
      "A specific object",
    ],
    period: "Feb–Dec 2026",
    sources: "Public reporting",
    eventsTip: "Every logged row in the audit, both sides.",
    ukTip: "Rows whose flag is British or western.",
    ruTip: "Rows whose flag is a Russian act or statement.",
    otTip: "Rows that are neither British nor Russian. Both current rows are American.",
    bandTip: "How explicitly Britain is the object of the signal. A judgement, marked as one.",
  },
  he: {
    title: "התיעוד, בספירה",
    home: "ספירה מאותם 80 אירועים מתוארכים. בדף הזה עדיין אין שורות.",
    timeline: "ספירה מהשורות בדף הזה. הרשימה, הרמות, התחומים והתרשים נשארים כפי שהם.",
    plot: "ספירה מאותו תיעוד של התרשים. כל נקודה עדיין אירוע אחד ברישום.",
    ladder: "ספירה מאותו תיעוד מתוארך שהסולם מניח על שלביו.",
    events: "אירועים מתוארכים",
    uk: "בריטי או מערבי",
    ru: "רוסי",
    ot: "צד שלישי",
    bands: "רמות",
    bandNames: [
      "בריטניה לא נקובה",
      "בריטניה נקובה, שגרה",
      "נאמר מחיר",
      "מושא מסוים",
    ],
    period: "פברואר–דצמבר 2026",
    sources: "דיווח פומבי",
    eventsTip: "כל שורה ברישום, משני הצדדים.",
    ukTip: "שורות שהדגל שלהן בריטי או מערבי.",
    ruTip: "שורות שהדגל שלהן מהלך או הצהרה רוסיים.",
    otTip: "שורות שאינן בריטיות ואינן רוסיות. שתי השורות הנוכחיות אמריקאיות.",
    bandTip: "עד כמה בריטניה היא המושא של האיתות. שיפוט, ומסומן כשיפוט.",
  },
} as const;

function pageOf(el: HTMLElement): Page {
  const page = el.dataset.page;
  if (page === "timeline" || page === "plot" || page === "ladder" || page === "home") return page;
  return "home";
}

export function RecordGlance({ page }: { page: Page }) {
  const [lang, setLang] = useState<"en" | "he">(readLang);
  const [counts, setCounts] = useState<RecordCounts>(() => countRecord(readEvents()));

  useEffect(() => {
    const sync = () => {
      setLang(readLang());
      setCounts(countRecord(readEvents()));
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    window.addEventListener("storage", sync);
    document.addEventListener("click", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("storage", sync);
      document.removeEventListener("click", sync);
    };
  }, []);

  const c = COPY[lang];
  const locale = lang === "he" ? "he-IL" : "en-GB";
  const lede = c[page];

  if (!counts.total) return null;

  return (
    <Card as="section" className="ukru-glance" aria-labelledby="ukru-glance-title" lang={lang} dir={lang === "he" ? "rtl" : "ltr"}>
      <CardHeader
        titleAs="h2"
        title={<span id="ukru-glance-title">{c.title}</span>}
        description={lede}
      >
        <span className="ukru-glance__badges">
          <Badge tone="neutral" size="md">{c.period}</Badge>
          <Badge tone="info" size="md" dot>{c.sources}</Badge>
        </span>
      </CardHeader>
      <CardContent>
        <dl className="ukru-glance__stats">
          <Stat label={c.events} tip={c.eventsTip} value={counts.total} locale={locale} emphasis />
          <Stat label={c.uk} tip={c.ukTip} value={counts.uk} locale={locale} />
          <Stat label={c.ru} tip={c.ruTip} value={counts.ru} locale={locale} />
          <Stat label={c.ot} tip={c.otTip} value={counts.ot} locale={locale} />
        </dl>
        <div className="ukru-glance__bands">
          <p className="ukru-glance__bands-label">{c.bands}</p>
          <ul>
            {counts.bands.map((n, i) => (
              <li key={c.bandNames[i]}>
                <Tooltip content={c.bandTip}>
                  <button type="button" className="ukru-glance__band">
                    <Badge tone="neutral" count={n} max={99} />
                    <span>{c.bandNames[i]}</span>
                  </button>
                </Tooltip>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({
  label,
  tip,
  value,
  locale,
  emphasis,
}: {
  label: string;
  tip: string;
  value: number;
  locale: string;
  emphasis?: boolean;
}) {
  return (
    <div className={emphasis ? "ukru-glance__stat is-lead" : "ukru-glance__stat"}>
      <dt>
        <Tooltip content={tip}>
          <button type="button" className="ukru-glance__tip">
            {label}
          </button>
        </Tooltip>
      </dt>
      <dd>
        <span className="ukru-glance__sr">{new Intl.NumberFormat(locale).format(value)}</span>
        <span aria-hidden="true">
          <CountUp to={value} from={0} duration={2} trigger="load" />
        </span>
      </dd>
    </div>
  );
}

export function mountRecordGlance(root: HTMLElement) {
  return pageOf(root);
}
