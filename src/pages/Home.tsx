import { useState } from "react";
import { Link } from "react-router";
import PantsIllustration from "../components/PantsIllustration";
import { DESTINATIONS, METHODS, goesTo, type Destination } from "../data/methods";
import { useFoldLog } from "../lib/foldLog";

const RULES = [
  {
    title: "Zip, button, empty",
    body: "Close everything up and take the receipts out of the pockets before you start. Everything lies flatter.",
  },
  {
    title: "Fold them warm",
    body: "Pants folded straight out of the dryer barely need smoothing. Pants left in the basket overnight do.",
  },
  {
    title: "Creases go on hangers",
    body: "If it has a pressed crease, hang it. Drawers are for denim, cotton and anything stretchy.",
  },
  {
    title: "Always tuck the crotch",
    body: "It's the one step people skip, and it's the difference between a lumpy fold and a clean rectangle.",
  },
];

export default function Home() {
  const [where, setWhere] = useState<Destination | "all">("all");
  const log = useFoldLog();
  const shown = where === "all" ? METHODS : METHODS.filter((m) => goesTo(m, where));

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">A field guide to folding pants</p>
          <h1>Fold your pants like you mean it.</h1>
          <p className="lead">
            Start with Matt's Way, the crisp department-store table fold, or pick where your pants are going.
            Every fold is drawn step by step.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/fold/matts-way">
              Start with Matt's Way
            </Link>
            <a className="button button-ghost" href="#folds">
              See all folds
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <PantsIllustration shape="flat" arrow="foldOver" />
        </div>
      </section>

      <section id="folds" className="section">
        <div className="section-head">
          <h2>Where are they going?</h2>
          <div className="chips" role="group" aria-label="Filter folds by where the pants are going">
            <button type="button" className="chip" aria-pressed={where === "all"} onClick={() => setWhere("all")}>
              Anywhere
            </button>
            {DESTINATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                className="chip"
                aria-pressed={where === d.id}
                onClick={() => setWhere(d.id)}
                title={d.blurb}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
        {where !== "all" && (
          <p className="section-note">{DESTINATIONS.find((d) => d.id === where)?.blurb}.</p>
        )}

        <ul className="cards">
          {shown.map((m) => {
            const folded = log.byMethod[m.id] ?? 0;
            return (
              <li key={m.id}>
                <Link className={`card${m.featured ? " card-featured" : ""}`} to={`/fold/${m.id}`}>
                  <div className="card-art">
                    <PantsIllustration shape={m.cover} cropped />
                  </div>
                  <div className="card-body">
                    <span className={`tag tag-${m.destination}`}>
                      {DESTINATIONS.find((d) => d.id === m.destination)?.label}
                    </span>
                    {m.featured && (
                      <span className="tag tag-featured">
                        {where === "drawer" ? "Best for drawers" : "Matt's pick"}
                      </span>
                    )}
                    <h3>{m.name}</h3>
                    <p>{m.tagline}</p>
                    <p className="meta">
                      {m.steps.length} steps · {m.time} · {m.difficulty}
                      {folded > 0 && <span className="meta-done"> · folded {folded}×</span>}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section rules">
        <h2>Matt's ground rules</h2>
        <ol className="rule-list">
          {RULES.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
