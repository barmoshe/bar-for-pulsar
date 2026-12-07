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
// band, a centred close. Copy stays honest to bar_builds/jobs/cv.md.
//
// Keep `CV` a plain string literal so cv-forge's rewiring regex still matches it.
const CV = "/Bar_Moshe_CV_Pulsar.pdf";
const CV_HREF = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + CV;

const LINKEDIN = "https://www.linkedin.com/in/barmoshe";
const GITHUB = "https://github.com/barmoshe";

const STEPS = [
  {
    title: "מסביר AI ללקוחות",
    body: "כעצמאי אני עובד מול הלקוח מהשיחה הראשונה: מה הוא צריך, הדגמה עובדת מוקדם, ומסירה. ב-Wochit אני Customer Support Engineer למשתמשים של עורך וידאו בענן.",
  },
  {
    title: "מבין איך Pulsar בנוי",
    body: "אני בונה סוכני AI עם כלים ושרתי MCP. על השאלה \"למה לא לחבר ChatGPT ישירות ל-Priority\" אני יודע לענות: המודל מנסח, הקוד מחשב, והחישוב מוצג.",
  },
  {
    title: "מוכן לפיתוח",
    body: "מפתח Full-stack ו-DevOps ב-Joomsy, סטארטאפ של חמישה אנשים. חיברתי את Stripe מקצה לקצה, מהתכנון ועד Production. כותב TypeScript, Python ו-Go.",
  },
];

const ROLES = [
  {
    role: "מפתח תוכנה",
    org: "Joomsy",
    rows: [
      ["צוות", "סטארטאפ, חמישה אנשים"],
      ["תחום", "Full-stack ו-DevOps"],
      ["תשלומים", "Stripe מקצה לקצה"],
    ],
  },
  {
    role: "בילדר AI",
    org: "עצמאי",
    rows: [
      ["לקוחות", "מהבריף ועד Production"],
      ["מוצרים", "אפליקציות Web ודפי נחיתה"],
      ["AI", "סוכנים וכלים ל-Claude Code"],
    ],
  },
  {
    role: "Customer Support Engineer",
    org: "Wochit",
    rows: [
      ["משתמשים", "עורך וידאו בענן"],
      ["עבודה", "תקלות, פתרון, והעברה לפיתוח"],
      ["מוצר", "שיפורים מתוך מה שמשתמשים כותבים"],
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

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    // Reading the theme the head script already applied (or the OS setting) on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(attr ? attr === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    try {
      localStorage.setItem("bfp.theme", next ? "dark" : "light");
    } catch {
      /* private mode: the choice lasts for this visit only */
    }
  };

  return (
    <button
      type="button"
      className="bfp-icon-btn"
      onClick={flip}
      aria-label={dark ? "מצב בהיר" : "מצב כהה"}
      aria-pressed={dark}
    >
      <Icon d={dark ? ICONS.sun : ICONS.moon} size={17} />
    </button>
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
              <a href="#fit">מה אני מביא</a>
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
            <ThemeToggle />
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
              מפתח Full-stack ו-DevOps ב-Joomsy, ועצמאי שבונה מערכות AI ללקוחות.
              <br />
              פונה בעקבות הפוסט של שמעון בקבוצה &quot;בינה מלאכותית Ai דרושים בתחום&quot;.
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

        {/* --- 01: what I bring, three steps on a rule --- */}
        <section id="fit" className="bfp-section">
          <div className="bfp-wrap">
            <div className="bfp-head" data-reveal>
              <div>
                <p className="bfp-label">
                  <span className="bfp-num">01</span>מה אני מביא
                </p>
                <h2>
                  מכירות ולקוחות עכשיו.
                  <br />
                  פיתוח, בהמשך.
                </h2>
              </div>
              <p className="bfp-lede">
                הפוסט מחפש מישהו לשיווק ולמכירות של מערכת AI, שישתלב אחר כך בפיתוח. כעצמאי אני עושה את
                שני הצדדים: מדבר עם הלקוח, ובונה לו את המערכת.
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
                  AI, נתונים ומוצרים.
                  <br />
                  עם קישור לכל אחד.
                </h2>
              </div>
              <p className="bfp-lede">פרויקטים שבניתי, עם קוד פתוח או גרסה חיה.</p>
            </div>

            <div className="bfp-bento">
              {/* entailer */}
              <article className="bfp-tile bfp-tile-wide" data-reveal>
                <p className="bfp-tag">
                  <span className="bfp-tag-icon">
                    <Icon d={ICONS.logic} size={16} />
                  </span>
                  לוגיקה
                  <span className="bfp-tag-num">01</span>
                </p>
                <h3>
                  <span className="bfp-ltr">entailer</span>: בודק אם מסקנה באמת נובעת מההנחות.
                </h3>
                <div className="bfp-paper bfp-logic">
                  <p className="bfp-premise">
                    <span className="bfp-k">הנחה</span>כל חשבונית שבוטלה לא נספרת כמכירה.
                  </p>
                  <p className="bfp-premise">
                    <span className="bfp-k">הנחה</span>חשבונית 4471 בוטלה.
                  </p>
                  <p className="bfp-conclusion">
                    <span className="bfp-k">מסקנה</span>חשבונית 4471 לא נספרת כמכירה.
                    <span className="bfp-ok">נובע</span>
                  </p>
                </div>
                <p className="bfp-note">
                  קוד פתוח ב-npm. הליבה בודקת בלי מודל שפה, ורק התרגום מטקסט לנוסחה עובר דרך מודל.
                </p>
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
              <article className="bfp-tile bfp-tile-wide" data-reveal>
                <p className="bfp-tag">
                  <span className="bfp-tag-icon">
                    <Icon d={ICONS.flow} size={16} />
                  </span>
                  נתונים
                  <span className="bfp-tag-num">02</span>
                </p>
                <h3>שירות עיבוד נתונים: Workflow אחד שמתאם workers בשלוש שפות.</h3>
                <div className="bfp-paper bfp-flow">
                  <p className="bfp-flow-head">
                    <span className="bfp-ltr">Temporal workflow</span>
                    <span className="bfp-chip-sm">Code Exchange</span>
                  </p>
                  {["Go", "Python", "TypeScript"].map((lang) => (
                    <p key={lang} className="bfp-flow-row">
                      <span className="bfp-ltr">{lang} worker</span>
                      <span className="bfp-flow-bar" aria-hidden="true" />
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

              {/* Tachroz */}
              <article className="bfp-tile" data-reveal>
                <p className="bfp-tag">
                  <span className="bfp-tag-icon">
                    <Icon d={ICONS.mic} size={16} />
                  </span>
                  מוצר
                  <span className="bfp-tag-num">03</span>
                </p>
                <h3>תחרוז: מאמן פריסטייל בעברית. בניתי, השקתי ומשווק בעצמי.</h3>
                <div className="bfp-paper bfp-beat" aria-hidden="true">
                  <span>חלום</span>
                  <span className="is-hit">מקום</span>
                  <span>היום</span>
                  <span>שלום</span>
                </div>
                <p className="bfp-note">Web ואפליקציה. שיווק בקבוצות פייסבוק וב-LinkedIn.</p>
                <p className="bfp-links-row">
                  <a href="https://tachroz.bar-builds.com" target="_blank" rel="noopener noreferrer">
                    לנסות
                  </a>
                </p>
              </article>

              {/* Playmark */}
              <article className="bfp-tile" data-reveal>
                <p className="bfp-tag">
                  <span className="bfp-tag-icon">
                    <Icon d={ICONS.bug} size={16} />
                  </span>
                  כלי פיתוח
                  <span className="bfp-tag-num">04</span>
                </p>
                <h3>
                  <span className="bfp-ltr">Playmark</span>: מסמנים באג תוך כדי משחק, ו-Claude Code מתקן.
                </h3>
                <div className="bfp-paper bfp-mark-card" aria-hidden="true">
                  <p>
                    <b>סימון</b> השחקן נתקע בקיר
                  </p>
                  <p className="bfp-chips">
                    <span>צילום</span>
                    <span>לוג</span>
                    <span>קוד</span>
                  </p>
                </div>
                <p className="bfp-note">קוד פתוח. Godot, Unity, Cocos Creator ו-three.js.</p>
                <p className="bfp-links-row">
                  <a href="https://playmark.bar-builds.com" target="_blank" rel="noopener noreferrer">
                    לאתר
                  </a>
                </p>
              </article>

              {/* Apartment hunter */}
              <article className="bfp-tile" data-reveal>
                <p className="bfp-tag">
                  <span className="bfp-tag-icon">
                    <Icon d={ICONS.home} size={16} />
                  </span>
                  חישובים
                  <span className="bfp-tag-num">05</span>
                </p>
                <h3>כלי החלטה לקניית דירה: השוואה, מס רכישה ומשכנתא.</h3>
                <div className="bfp-paper bfp-calc" aria-hidden="true">
                  <p>
                    <span>מדרגות מס רכישה</span>
                    <Icon d={ICONS.check} size={13} />
                  </p>
                  <p>
                    <span>מחשבון משכנתא</span>
                    <Icon d={ICONS.check} size={13} />
                  </p>
                  <p>
                    <span>השוואה צד לצד</span>
                    <Icon d={ICONS.check} size={13} />
                  </p>
                </div>
                <p className="bfp-note">גרסה חיה, בנויה ב-Next.js.</p>
                <p className="bfp-links-row">
                  <a href="https://apartment-hunter-one.vercel.app" target="_blank" rel="noopener noreferrer">
                    לנסות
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
                    איפה אני עובד,
                    <br />
                    ומה אני עושה שם.
                  </h2>
                </div>
                <p className="bfp-lede">שלושה תפקידים במקביל: פיתוח במוצר, בנייה ללקוחות, ותמיכה במשתמשים.</p>
              </div>
              <div className="bfp-roles">
                {ROLES.map((r) => (
                  <div key={r.org} className="bfp-role">
                    <p className="bfp-role-head">
                      <i className="bfp-dot" aria-hidden="true" />
                      תפקיד: {r.role}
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
            <p className="bfp-lede bfp-lede-center">אשמח לשיחה, בטלפון או פנים מול פנים.</p>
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
            <p className="bfp-footer-head">העמוד</p>
            <a href="#fit">מה אני מביא</a>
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
          <p>עמוד שבניתי בשביל הפנייה ל-PulsarERP. לא עמוד רשמי של PulsarERP.</p>
          <p>© 2026 בר משה</p>
        </div>
      </footer>
    </div>
  );
}
