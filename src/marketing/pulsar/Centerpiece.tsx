"use client";

import { useEffect, useRef } from "react";

// The hero's centerpiece, rebuilt from PulsarERP's own opening (site.pulsarerp.com,
// read 07/12): a ridge-line drawing over a product window where a question is
// asked, the sources are read, and the answer comes back with where each line
// came from. Here the question is the job post and the source is Bar's CV.
// Nothing of theirs is reused: the drawing, the window and the mark are new.

// ---- Ridge lines: a deterministic "pulse" field, one path per line ----
const W = 1200;
const LINES = 22;
const STEP = 12;

function ridgeY(i: number, x: number): number {
  const base = 26 + i * 7.2;
  const t = x / W;
  // Peaks gather toward the middle, like a signal; each line gets its own shape.
  const center = Math.exp(-Math.pow((t - 0.5) / 0.13, 2));
  const a = Math.sin(i * 1.7 + x * 0.021) * 0.5 + 0.5;
  const b = Math.sin(i * 0.9 - x * 0.013 + 2.1) * 0.5 + 0.5;
  const amp = (18 + 34 * a * b) * center * (0.55 + 0.45 * Math.sin(i * 0.6 + 1));
  const ripple = Math.sin(x * 0.05 + i) * 0.9;
  return base - Math.max(0, amp) + ripple;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

const RIDGES = Array.from({ length: LINES }, (_, i) => {
  const pts: string[] = [];
  for (let x = 0; x <= W; x += STEP) pts.push(`${x},${r2(ridgeY(i, x))}`);
  const line = `M${pts.join(" L")}`;
  // Closed shape filled with the page colour, so nearer lines hide the ones behind.
  const fill = `${line} L${W},200 L0,200 Z`;
  return { line, fill, fade: r2(0.35 + (i / LINES) * 0.65) };
});

export function Ridges() {
  return (
    <svg className="bfp-ridges" viewBox={`0 0 ${W} 200`} preserveAspectRatio="none" aria-hidden="true">
      {RIDGES.map((r, i) => (
        <g key={i} opacity={r.fade}>
          <path d={r.fill} className="bfp-ridge-fill" />
          <path d={r.line} className="bfp-ridge-line" />
        </g>
      ))}
    </svg>
  );
}

// ---- The mark: concentric arcs around a core, drawn for this page ----
export function PulseMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-24 -24 48 48" aria-hidden="true" className="bfp-mark">
      <path d="M-20.5 5.5A21.2 21.2 0 0 1 5.5 -20.5" className="bfp-mark-arc a1" />
      <path d="M20.5 -5.5A21.2 21.2 0 0 1 -5.5 20.5" className="bfp-mark-arc a1" />
      <path d="M-14 4A14.6 14.6 0 0 1 4 -14" className="bfp-mark-arc a2" />
      <path d="M14 -4A14.6 14.6 0 0 1 -4 14" className="bfp-mark-arc a2" />
      <circle r="6.2" className="bfp-mark-core" />
    </svg>
  );
}

// ---- Small line icons, same weight as Pulsar's ----
function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const ICONS = {
  plus: "M12 5v14M5 12h14",
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  sliders: "M4 6h10M18 6h2M4 18h4M12 18h8M14 4v4M8 16v4",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
  check: "M5 12.5l4.2 4.2L19 7",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",
  arrowUp: "M12 19V5M6 11l6-6 6 6",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  flow: "M5 6h4v4H5zM15 14h4v4h-4zM9 8h3a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2",
  logic: "M4 7h7M4 12h7M4 17h16M15 5l4 4-4 4",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18.5 20a6.5 6.5 0 0 0-2.5-5.1",
};

export { Icon };

// What the post asks for, and what in Bar's background answers it.
const ROWS = [
  { need: "ידע ב-AI", read: "בונה סוכני AI ושרתי MCP, גם ללקוחות", src: "GitHub" },
  { need: "שיווק ומכירות", read: "עובד ישירות מול לקוחות: פגישת היכרות, הדגמה ומסירה", src: "קורות חיים" },
  { need: "פיתוח בהמשך", read: "מפתח Full-stack ו-DevOps ב-Joomsy", src: "קורות חיים" },
  { need: "רקע הנדסי", read: "תואר ראשון במדעי המחשב, Afeka", src: "קורות חיים" },
];

export function DemoWindow({ askHref }: { askHref: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Plays the conversation once, when the window comes into view. Without JS, or
  // with reduced motion, the finished conversation is simply there.
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.setAttribute("data-play", "armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute("data-play", "run");
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="bfp-demo" ref={ref}>
      <div className="bfp-window">
        <div className="bfp-titlebar">
          <span className="bfp-title">בר משה · מול הפוסט</span>
          <span className="bfp-chip">נתונים אמיתיים</span>
          <span className="bfp-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="bfp-app">
          <aside className="bfp-side" aria-label="תפריט ההדגמה">
            <div className="bfp-side-brand">
              <PulseMark size={20} />
              <span>bar for Pulsar</span>
            </div>
            <span className="bfp-new">
              <Icon d={ICONS.plus} size={14} />
              שיחה חדשה
            </span>
            <ul className="bfp-side-list">
              <li>
                <Icon d={ICONS.file} size={14} />
                קורות חיים
              </li>
              <li>
                <Icon d={ICONS.chart} size={14} />
                פרויקטים
              </li>
              <li>
                <Icon d={ICONS.sliders} size={14} />
                פרטי קשר
              </li>
            </ul>
            <p className="bfp-side-head">שיחות</p>
            <ul className="bfp-side-list">
              <li className="is-on">
                <Icon d={ICONS.chat} size={14} />
                התאמה לתפקיד
              </li>
              <li>
                <Icon d={ICONS.chat} size={14} />
                ניסיון ב-AI
              </li>
              <li>
                <Icon d={ICONS.chat} size={14} />
                עבודה מול לקוחות
              </li>
            </ul>
            <p className="bfp-side-head bfp-side-head-end">מקורות</p>
            <ul className="bfp-sources">
              <li>
                <i className="bfp-dot" />
                קורות חיים <span>קריאה בלבד</span>
              </li>
              <li>
                <i className="bfp-dot" />
                <span className="bfp-ltr">GitHub</span>
              </li>
              <li>
                <i className="bfp-dot" />
                <span className="bfp-ltr">LinkedIn</span>
              </li>
            </ul>
          </aside>

          <div className="bfp-chat">
            <p className="bfp-q bfp-seq" style={{ "--d": "0ms" } as React.CSSProperties}>
              במה בר יכול לעזור ל-Pulsar, במכירות עכשיו ובפיתוח בהמשך?
            </p>
            <ul className="bfp-steps">
              <li className="bfp-seq" style={{ "--d": "700ms" } as React.CSSProperties}>
                <Icon d={ICONS.check} size={14} />
                קרא את קורות החיים
              </li>
              <li className="bfp-seq" style={{ "--d": "1300ms" } as React.CSSProperties}>
                <Icon d={ICONS.check} size={14} />
                השווה לדרישות בפוסט
              </li>
            </ul>
            <p className="bfp-answer bfp-seq" style={{ "--d": "2000ms" } as React.CSSProperties}>
              בר בונה מערכות <span className="bfp-ltr">AI</span> <mark>ועובד ישירות מול לקוחות</mark>.
            </p>
            <div className="bfp-table bfp-seq" style={{ "--d": "2500ms" } as React.CSSProperties}>
              <div className="bfp-tr bfp-th" aria-hidden="true">
                <span>דרישה</span>
                <span>מה יש לבר</span>
                <span>מקור</span>
              </div>
              <ul className="bfp-rows" aria-label="הדרישות בפוסט, ומה יש לבר מול כל אחת">
                {ROWS.map((r, i) => (
                  <li
                    key={r.need}
                    className="bfp-tr bfp-seq"
                    style={{ "--d": `${2700 + i * 260}ms` } as React.CSSProperties}
                  >
                    <span className="bfp-need">{r.need}</span>
                    <span>{r.read}</span>
                    <span className="bfp-src">{r.src}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a className="bfp-ask" href={askHref} target="_blank" rel="noopener noreferrer">
              <span>שאלות על בר? בוואטסאפ…</span>
              <span className="bfp-send" aria-hidden="true">
                <Icon d={ICONS.arrowUp} size={15} />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="bfp-float bfp-float-a" aria-hidden="true">
        <span className="bfp-float-icon">
          <Icon d={ICONS.check} size={14} />
        </span>
        <span>
          <b className="bfp-ltr">Stripe</b>
          <small>תשלומים מקצה לקצה ב-Joomsy</small>
        </span>
      </div>
      <div className="bfp-float bfp-float-b" aria-hidden="true">
        <b className="bfp-ltr">Temporal</b>
        <small>מופיע ב-Code Exchange</small>
      </div>
    </div>
  );
}
