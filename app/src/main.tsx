import { logoUrl } from "./brand";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/instrument-sans/index.css";
import "./style.css";
import { cards, stops } from "./data";
import { start } from "./stage";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function go(p: number) {
  window.scrollTo({
    top: (p * (document.documentElement.scrollHeight - innerHeight)) / 10,
    behavior: reduced.matches ? "instant" : "smooth",
  });
}
function End({ land = false }: { land?: boolean }) {
  return (
    <section className={land ? "land" : "paper"}>
      <small>Your time / your rules</small>
      <h2>
        <span>
          <b>Make</b> <b>Time</b>
        </span>
        <span>
          <b>Yours.</b>
        </span>
      </h2>
      {land ? <img className="outline" alt="" /> : <div className="shadow" />}
      <footer>
        <div>
          <p>
            {land
              ? "The view is better when nothing is due. Pick your card and take the long way round."
              : "Three tiers. Up to 200 days to pay, with no interest. One calm way to pay for the life you actually want."}
          </p>
          <button className="pill" onClick={() => go(2)}>
            Find Your Card{" "}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M2 12L12 2M2 2H12V12" />
            </svg>
          </button>
        </div>
        <small>
          <button onClick={() => go(0)}><img src={logoUrl} alt="Mohla" /></button>
          <span>
            Independent design concept. All cards and figures are fictional.
          </span>
        </small>
      </footer>
    </section>
  );
}
function App() {
  const [tip, set] = useState(false);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", () => set(false), { passive: true });
    document.fonts
      .load('600 30px "Instrument Sans Variable"')
      .then(() => document.fonts.ready)
      .then(() => start(reduced));
  }, []);
  return (
    <main>
      <div className="flow" />
      <section className="hero">
        <nav>
          <button className="logo" onClick={() => go(0)}>
            <img src={logoUrl} alt="Mohla" />
          </button>
          <button onClick={() => go(2)}>Cards</button>
          <button onClick={() => go(3.4)}>140 Days</button>
          <button className="pill" onClick={() => go(10)}>
            Get a card
          </button>
        </nav>
        <aside>
          Fictional concept<br />
          Shariah-compliant
          <br />
          Up to 200 days
          <button
            aria-label="About Mohla cards"
            aria-expanded={tip}
            onClick={() => set(!tip)}
          >
            ✦
          </button>
          {tip && (
            <div role="tooltip">
              Scroll to compare all three tiers. These are fictional cards for a design study.
            </div>
          )}
        </aside>
        <div className="intro">
          <p>
            A Mohla Card with up to 200 days to pay and no interest. More time
            to live on your own terms.
          </p>
          <button className="pill" onClick={() => go(2)}>
            Explore the cards <i>↓</i>
          </button>
        </div>
      </section>
      <h1>
        <span>Freedom</span> <span>Beyond Limits.</span>
      </h1>
      <section className="collection">
        <header>
          <button className="logo" onClick={() => go(0)}>
            <img src={logoUrl} alt="Mohla" />
          </button>
          <small>Three tiers</small>
          <small>Fictional concept</small>
        </header>
        {cards.map(({ name, line, rows }) => (
          <article key={name}>
            <div className="title">
              <h2>{name}</h2>
              <p>{line}</p>
            </div>
            {rows.map(([value, unit, desc], i) => (
              <div className="row" key={value}>
                <small>0{i + 1}</small>
                <div>
                  <strong>{value}</strong> {unit}
                </div>
                <p>{desc}</p>
              </div>
            ))}
          </article>
        ))}
        <div className="dots">
          <output />
          {cards.map(({ name }, i) => (
            <button key={name} onClick={() => go(stops[i])}>
              {name}
            </button>
          ))}
        </div>
      </section>
      <End />
      <div className="render" aria-hidden="true" />
      <End land />
      <div className="rim" />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
