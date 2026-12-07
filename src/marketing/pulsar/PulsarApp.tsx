"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/src/lib/reveal";
import { buildMailtoHref, buildWhatsAppHref, contactEmail } from "@/src/lib/contact";
import { DemoWindow, ICONS, Icon, PulseMark, Ridges } from "./Centerpiece";

// bar-for-pulsar: a one-page pitch for PulsarERP (site.pulsarerp.com), after
// Shimon Kahlon's post in the "בינה מלאכותית Ai דרושים בתחום" Facebook group
// (07/12). Built in Pulsar's own layout language: warm ivory, coral accent,
// Hebrew serif headlines with Latin words in italic, a product window in the
// hero, numbered section heads, three steps on a rule, a bento of tiles, a dark
// band, a centred close. Light only (Bar, 07/12).
//
// Proof, as Bar chose it (07/12): client systems without client names, Joomsy
// in production, and the data/AI open source. Facts from Bar on 07/12: Joomsy
// and freelance are current, Wochit is past, he is open to this role.
//
// Keep `CV` a plain string literal so cv-forge's rewiring regex still matches it.
const CV = "/Bar_Moshe_CV_Pulsar.pdf";
const CV_HREF = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + CV;

const LINKEDIN = "https://www.linkedin.com/in/barmoshe";
const GITHUB = "https://github.com/barmoshe";

const STEPS = [
  {
    title: "עבודה מול לקוחות",
    body: "כעצמאי אני מוביל כל פרויקט מהפגישה הראשונה: מבין מה הלקוח צריך, מראה לו גרסה עובדת מוקדם, ונשאר איתו גם אחרי המסירה. לפני זה הייתי בתמיכה הטכנית של Wochit.",
  },
  {
    title: "AI על נתונים של עסק",
    body: "בניתי ללקוחות סוכן AI שעובד מול מערכת הזמנות ולא משנה כלום בלי אישור, ודוח בוקר שבו הבדיקות נעשות בנוסחאות ולא במודל. אני יודע להסביר ללקוח למה זה חשוב.",
  },
  {
    title: "פיתוח",
    body: "מפתח Full-stack ו-DevOps ב-Joomsy, סטארטאפ של חמישה אנשים. חיברתי את Stripe מקצה לקצה, מהתכנון ועד Production. כותב ב-TypeScript, Python ו-Go.",
  },
];

const ROLES = [
  {
    role: "מפתח תוכנה",
    org: "Joomsy, היום",
    rows: [
      ["החברה", "סטארטאפ, חמישה אנשים"],
      ["התפקיד", "Full-stack ו-DevOps"],
      ["תשלומים", "Stripe מקצה לקצה"],
    ],
  },
  {
    role: "בילדר AI",
    org: "עצמאי, היום",
    rows: [
      ["לקוחות", "קליניקה, חברת מדיה, סטודיו אימונים"],
      ["מה", "מערכות Web, אוטומציות וסוכני AI"],
      ["תהליך", "מהפגישה הראשונה ועד Production"],
    ],
  },
  {
    role: "Customer Support Engineer",
    org: "Wochit, בעבר",
    rows: [
      ["המוצר", "עורך וידאו בענן"],
      ["העבודה", "פתרון תקלות של משתמשים"],
      ["פיתוח", "העברת משוב לצוותי הפיתוח"],
    ],
  },
];

function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.75 2.75 0 0 0-.86 2.04 4.8 4.8 0 0 0 1 2.53 10.9 10.9 0 0 0 4.2 3.7c1.56.68 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z"
      />
    </svg>
  );
}

// The three steps take turns, the way Pulsar's "how it works" walks through its
// own: the current one lit, the rule above it filling. Static under reduced motion.
function Steps() {
  const [active, setActive] = useState(0);
  const [cycling, setCycling] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCycling(true);
    const id = window.setInterval(() => setActive((a) => (a + 1) % STEPS.length), 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ol className={`bfp-steps-row${cycling ? " is-cycling" : ""}`}>
      {STEPS.map((s, i) => (
        <li key={s.title} className={i === active ? "is-active" : undefined}>
          <span className="bfp-step-num" aria-hidden="true">
            {i + 1}
          </span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

function Tag({ icon, label, num }: { icon: string; label: string; num: string }) {
  return (
    <p className="bfp-tag">
      <span className="bfp-tag-icon">
        <Icon d={icon} size={16} />
      </span>
      {label}
      <span className="bfp-tag-num">{num}</span>
    </p>
  );
}

export function PulsarApp() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = buildWhatsAppHref("היי בר, ראיתי את העמוד שבנית בשביל Pulsar. ");
  const mailHref = buildMailtoHref("בר משה, בשביל PulsarERP");

  return (
    <div className="pulsar-root">
      <a className="pulsar-skip" href="#main">
        דילוג לתוכן
      </a>

      <header className={`bfp-header${scrolled ? " is-scrolled" : ""}`}>
        <nav className="bfp-wrap bfp-nav" aria-label="ראשי">
          <a className="bfp-wordmark" href="#main">
            <PulseMark />
            <span>
              bar for <b>Pulsar</b>
              <span className="bfp-wordmark-erp">ERP</span>
            </span>
          </a>
          <ul className="bfp-links">
            <li>
              <a href="#fit">התאמה</a>
            </li>
            <li>
              <a href="#work">פרויקטים</a>
            </li>
            <li>
              <a href="#path">ניסיון</a>
            </li>
            <li>
              <a href="#contact">פרטי קשר</a>
            </li>
          </ul>
          <div className="bfp-nav-end">
            <a className="bfp-btn bfp-btn-sm" href={waHref} target="_blank" rel="noopener noreferrer">
              לשיחה בוואטסאפ
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* --- opening: mono eyebrow, two-line serif headline, coral + outline CTAs, the window --- */}
        <section className="bfp-opening">
          <div className="bfp-glow" aria-hidden="true" />
          <div className="bfp-wrap bfp-opening-copy">
            <p className="bfp-eyebrow" dir="ltr">
              AI · FULL-STACK · FOR PULSAR ERP
            </p>
            <h1>
              <span className="bfp-h1-soft">
                בר משה, בילדר <em>AI</em>
              </span>
              <span className="bfp-h1-strong">
                בשביל <em>Pulsar</em>
                <i>.</i>
              </span>
            </h1>
            <p className="bfp-lead">
              מפתח Full-stack ב-Joomsy, ובונה מערכות AI ללקוחות כעצמאי.
              <br />
              ראיתי את הפוסט של שמעון, ואשמח להצטרף ל-Pulsar.
            </p>
            <div className="bfp-actions">
              <a className="bfp-btn" href={waHref} target="_blank" rel="noopener noreferrer">
                <WhatsIcon />
                לשיחה בוואטסאפ
                <Icon d={ICONS.arrowLeft} size={16} />
              </a>
              <a className="bfp-btn-ghost" href={CV_HREF} target="_blank" rel="noopener noreferrer">
                קורות חיים
              </a>
            </div>
          </div>

          <div className="bfp-stage">
            <Ridges />
            <div className="bfp-wrap">
              <DemoWindow askHref={waHref} />
            </div>
          </div>
        </section>

        {/* --- 01: fit, three steps on a rule --- */}
        <section id="fit" className="bfp-section">
          <div className="bfp-wrap">
            <div className="bfp-head" data-reveal>
              <div>
                <p className="bfp-label">
                  <span className="bfp-num">01</span>התאמה לתפקיד
                </p>
                <h2>
                  מכירות עכשיו,
                  <br />
                  פיתוח בהמשך.
                </h2>
              </div>
              <p className="bfp-lede">
                בפוסט כתוב שהתפקיד מתחיל בשיווק ומכירות, ועובר בהמשך לפיתוח. כעצמאי אני כבר עושה את שניהם:
                מדבר עם הלקוח, ובונה לו את המערכת.
              </p>
            </div>
            <div data-reveal>
              <Steps />
              <a className="bfp-more" href={CV_HREF} target="_blank" rel="noopener noreferrer">
                קורות חיים מלאים
                <Icon d={ICONS.arrowLeft} size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* --- 02: selected work, Pulsar's bento: two wide tiles, then three --- */}
        <section id="work" className="bfp-section">
          <div className="bfp-wrap">
            <div className="bfp-head" data-reveal>
              <div>
                <p className="bfp-label">
                  <span className="bfp-num">02</span>פרויקטים נבחרים
                </p>
                <h2>
                  מערכות ללקוחות,
                  <br />
                  וקוד פתוח.
                </h2>
              </div>
              <p className="bfp-lede">
                מערכות שבניתי ללקוחות ופועלות אצלם היום, ושני פרויקטים בקוד פתוח.
              </p>
            </div>

            <div className="bfp-bento">
              {/* Clinic room booking + MCP agent */}
              <article className="bfp-tile bfp-tile-wide" data-reveal>
                <Tag icon={ICONS.calendar} label="לקוח · קליניקה" num="01" />
                <h3>מערכת להזמנת חדרים בקליניקה, עם סוכן AI.</h3>
                <div className="bfp-paper bfp-agent" aria-hidden="true">
                  <p className="bfp-agent-head">
                    <span>הסוכן מכין שינוי</span>
                    <span className="bfp-chip-sm">דוגמה</span>
                  </p>
                  <p className="bfp-agent-line">העברת הזמנה מחדר 2 לחדר 3, יום שלישי ב-10:00</p>
                  <p className="bfp-agent-actions">
                    <span className="bfp-agent-ok">אישור</span>
                    <span className="bfp-agent-no">ביטול</span>
                    <small>שום דבר לא משתנה לפני אישור</small>
                  </p>
                </div>
                <p className="bfp-note">
                  הזמנה מהאתר, מערכת לצוות, ושרת MCP שדרכו סוכן AI עובד מול המערכת. כל שינוי שהסוכן מכין נכנס רק
                  אחרי אישור.
                </p>
              </article>

              {/* Morning report digest */}
              <article className="bfp-tile bfp-tile-wide" data-reveal>
                <Tag icon={ICONS.mail} label="לקוח · חברת מדיה" num="02" />
                <h3>דוח בוקר אוטומטי שמסכם את הנתונים של אתמול.</h3>
                <div className="bfp-paper bfp-digest" aria-hidden="true">
                  <p className="bfp-agent-head">
                    <span>סיכום בוקר · 08:40</span>
                    <span className="bfp-chip-sm">דוגמה</span>
                  </p>
                  <p className="bfp-digest-row">
                    <span>צריכת תוכן</span>
                    <span className="bfp-ok">הגיע</span>
                  </p>
                  <p className="bfp-digest-row is-warn">
                    <span>פושים: הדוח הגיע ריק. כדאי לפנות לבעל הדוח</span>
                    <span className="bfp-warn">ריק</span>
                  </p>
                </div>
                <p className="bfp-note">
                  כל בוקר המערכת קוראת את הדוחות מהמייל, GPT מסכם, והסיכום נשלח בטלגרם. הבדיקה אם דוח הגיע ריק או
                  ישן נעשית בנוסחה קבועה, לא על ידי המודל.
                </p>
              </article>

              {/* Training studio app */}
              <article className="bfp-tile" data-reveal>
                <Tag icon={ICONS.users} label="לקוח · סטודיו" num="03" />
                <h3>מערכת לניהול סטודיו אימונים.</h3>
                <div className="bfp-paper bfp-calc" aria-hidden="true">
                  <p>
                    <span>מתאמנים ותוכניות אימון</span>
                    <Icon d={ICONS.check} size={13} />
                  </p>
                  <p>
                    <span>תבניות אימון</span>
                    <Icon d={ICONS.check} size={13} />
                  </p>
                  <p>
                    <span>היסטוריית אימונים</span>
                    <Icon d={ICONS.check} size={13} />
                  </p>
                </div>
                <p className="bfp-note">פועלת ב-Production, וכל גרסה עוברת קודם סביבת בדיקה.</p>
              </article>

              {/* entailer */}
              <article className="bfp-tile" data-reveal>
                <Tag icon={ICONS.logic} label="קוד פתוח" num="04" />
                <h3>
                  <span className="bfp-ltr">entailer</span>: בודק אם מסקנה באמת נובעת מההנחות.
                </h3>
                <div className="bfp-paper bfp-logic" aria-hidden="true">
                  <p className="bfp-premise">
                    <span className="bfp-k">הנחה</span>חשבונית מבוטלת לא נספרת כמכירה.
                  </p>
                  <p className="bfp-premise">
                    <span className="bfp-k">הנחה</span>חשבונית 4471 בוטלה.
                  </p>
                  <p className="bfp-conclusion">
                    <span className="bfp-k">מסקנה</span>4471 לא נספרת.
                    <span className="bfp-ok">נובע</span>
                  </p>
                </div>
                <p className="bfp-note">שש חבילות ב-npm. הבדיקה דטרמיניסטית, ומודל שפה משמש רק לתרגום טקסט לנוסחה.</p>
                <p className="bfp-links-row">
                  <a href="https://barmoshe.github.io/entailer/" target="_blank" rel="noopener noreferrer">
                    לאתר
                  </a>
                  <a href="https://github.com/barmoshe/entailer" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </p>
              </article>

              {/* Temporal */}
              <article className="bfp-tile" data-reveal>
                <Tag icon={ICONS.flow} label="קוד פתוח" num="05" />
                <h3>שירות לעיבוד נתונים ב-Temporal, עם workers בשלוש שפות.</h3>
                <div className="bfp-paper bfp-flow" aria-hidden="true">
                  {["Go", "Python", "TypeScript"].map((lang) => (
                    <p key={lang} className="bfp-flow-row">
                      <span className="bfp-ltr">{lang}</span>
                      <span className="bfp-flow-bar" />
                      <span className="bfp-flow-ok">
                        <Icon d={ICONS.check} size={13} />
                      </span>
                    </p>
                  ))}
                </div>
                <p className="bfp-note">מופיע ב-Code Exchange של Temporal.</p>
                <p className="bfp-links-row">
                  <a
                    href="https://temporal.io/code-exchange/cross-language-data-processing-service-with-temporal"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ב-Temporal
                  </a>
                  <a href="https://github.com/barmoshe/data-processing-service" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* --- 03: experience, Pulsar's dark band with role cards --- */}
        <section id="path" className="bfp-section bfp-band-wrap">
          <div className="bfp-wrap">
            <div className="bfp-band tone-dark" data-reveal>
              <div className="bfp-head bfp-head-band">
                <div>
                  <p className="bfp-label">
                    <span className="bfp-num">03</span>ניסיון והשכלה
                  </p>
                  <h2>
                    איפה אני עובד היום,
                    <br />
                    ואיפה עבדתי.
                  </h2>
                </div>
                <p className="bfp-lede">שני תפקידים היום, ותמיכה טכנית לפני כן.</p>
              </div>
              <div className="bfp-roles">
                {ROLES.map((r) => (
                  <div key={r.org} className="bfp-role">
                    <p className="bfp-role-head">
                      <i className="bfp-dot" aria-hidden="true" />
                      {r.role}
                      <span className="bfp-role-org">{r.org}</span>
                    </p>
                    <dl>
                      {r.rows.map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <p className="bfp-band-foot">
                <b>השכלה:</b> תואר ראשון במדעי המחשב, Afeka. סדנת DevOps ב-Wix: EKS, Kubernetes ו-Terraform.
              </p>
            </div>
          </div>
        </section>

        {/* --- 04: close, centred serif with the coral half --- */}
        <section id="contact" className="bfp-close">
          <div className="bfp-glow bfp-glow-close" aria-hidden="true" />
          <div className="bfp-wrap" data-reveal>
            <p className="bfp-label bfp-label-center">
              <span className="bfp-num">04</span>פרטי קשר
            </p>
            <h2>
              בוא נדבר
              <br />
              על <span className="bfp-coral">Pulsar</span>.
            </h2>
            <p className="bfp-lede bfp-lede-center">אשמח לשיחה, בטלפון או בפגישה.</p>
            <div className="bfp-close-actions">
              <a className="bfp-btn" href={waHref} target="_blank" rel="noopener noreferrer">
                <WhatsIcon />
                לשיחה בוואטסאפ
                <Icon d={ICONS.arrowLeft} size={16} />
              </a>
              <a className="bfp-mono-link" href={mailHref}>
                {contactEmail}
              </a>
              <a className="bfp-mono-link bfp-text-link" href={CV_HREF} target="_blank" rel="noopener noreferrer">
                קורות חיים, PDF
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bfp-footer">
        <div className="bfp-wrap bfp-footer-grid">
          <div>
            <p className="bfp-wordmark bfp-wordmark-sm">
              <PulseMark size={20} />
              <span>
                bar for <b>Pulsar</b>
                <span className="bfp-wordmark-erp">ERP</span>
              </span>
            </p>
            <p className="bfp-footer-note">בר משה, בילדר AI ומפתח Full-stack.</p>
          </div>
          <div>
            <p className="bfp-footer-head">בעמוד</p>
            <a href="#fit">התאמה</a>
            <a href="#work">פרויקטים</a>
            <a href="#path">ניסיון</a>
          </div>
          <div>
            <p className="bfp-footer-head">קישורים</p>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={CV_HREF} target="_blank" rel="noopener noreferrer">
              קורות חיים
            </a>
          </div>
          <div>
            <p className="bfp-footer-head">קשר</p>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={mailHref}>אימייל</a>
          </div>
        </div>
        <div className="bfp-wrap bfp-footer-bottom">
          <p>את העמוד בניתי בשביל הפנייה ל-PulsarERP. הוא לא קשור רשמית ל-PulsarERP.</p>
          <p>© 2026 בר משה</p>
        </div>
      </footer>
    </div>
  );
}
