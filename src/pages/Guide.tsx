import { useCallback, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import PantsIllustration from "../components/PantsIllustration";
import { DESTINATIONS, METHODS, findMethod, type Method } from "../data/methods";
import { recordFold, type FoldLog } from "../lib/foldLog";
import NotFound from "./NotFound";

export default function Guide() {
  const { methodId } = useParams();
  const method = findMethod(methodId);
  if (!method) return <NotFound />;
  // Keyed so switching folds starts fresh.
  return <GuideFor key={method.id} method={method} />;
}

function GuideFor({ method }: { method: Method }) {
  const [params, setParams] = useSearchParams();
  const [finished, setFinished] = useState<FoldLog | null>(null);
  const count = method.steps.length;
  const requested = Number(params.get("step"));
  const index = Number.isInteger(requested) && requested >= 1 && requested <= count ? requested - 1 : 0;
  const step = method.steps[index];
  const isLast = index === count - 1;
  const destination = DESTINATIONS.find((d) => d.id === method.destination);

  const goTo = useCallback(
    (i: number) => {
      const clamped = Math.min(Math.max(i, 0), count - 1);
      setFinished(null);
      setParams(clamped === 0 ? {} : { step: String(clamped + 1) }, { replace: true });
    },
    [count, setParams],
  );

  useEffect(() => {
    document.title = `${method.name} · Pants with Matt`;
    return () => {
      document.title = "Pants with Matt";
    };
  }, [method.name]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight" && !isLast) goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, index, isLast]);

  const others = METHODS.filter((m) => m.id !== method.id);

  return (
    <article className="guide">
      <Link to="/" className="back-link">
        ← All folds
      </Link>
      <header className="guide-head">
        <h1>{method.name}</h1>
        <p className="lead">{method.tagline}</p>
        <ul className="facts">
          <li>
            <span>{method.destination === "shelf" ? "Goes on the" : "Goes in the"}</span> {destination?.label.toLowerCase()}
            {method.alsoGoes?.map((d) => (
              <span key={d}> or {d === "shelf" ? "on the" : "in the"} <strong>{d}</strong></span>
            ))}
          </li>
          <li>
            <span>Takes</span> {method.time}
          </li>
          <li>
            <span>Level</span> {method.difficulty}
          </li>
        </ul>
      </header>

      <section className="stage" aria-live="polite">
        <div className="stage-art" key={`${index}-${finished ? "done" : ""}`}>
          <span className={`step-badge${finished ? " is-done" : ""}`} aria-hidden="true">
            {finished ? "✓" : index + 1}
          </span>
          <PantsIllustration
            shape={step.shape}
            arrow={finished ? undefined : step.arrow}
            label={`${step.title}: illustration`}
          />
        </div>

        <div className="stage-copy">
          {finished ? (
            <div className="done">
              <p className="kicker">Nicely done</p>
              <h2>That's a fold.</h2>
              <p>
                You've done {method.name} {finished.byMethod[method.id]}{" "}
                {finished.byMethod[method.id] === 1 ? "time" : "times"}, and folded {finished.total}{" "}
                {finished.total === 1 ? "pair" : "pairs"} in all.
              </p>
              <div className="controls">
                <button type="button" className="button" onClick={() => goTo(0)}>
                  Fold another pair
                </button>
                <Link className="button button-ghost" to="/">
                  Try a different fold
                </Link>
              </div>
            </div>
          ) : (
            <>
              <p className="kicker">
                Step {index + 1} of {count}
              </p>
              <h2>{step.title}</h2>
              <p className="step-body">{step.body}</p>
              {step.tip && (
                <aside className="tip">
                  <strong>Matt's tip</strong> {step.tip}
                </aside>
              )}
              <div className="controls">
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                >
                  Back
                </button>
                {isLast ? (
                  <button type="button" className="button" onClick={() => setFinished(recordFold(method.id))}>
                    I folded a pair
                  </button>
                ) : (
                  <button type="button" className="button" onClick={() => goTo(index + 1)}>
                    Next step
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        <ol className="progress" aria-label="Steps">
          {method.steps.map((s, i) => (
            <li key={i}>
              <button
                type="button"
                className="progress-dot"
                data-state={i < index ? "past" : i === index ? "current" : "future"}
                aria-current={i === index ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.title}`}
                onClick={() => goTo(i)}
              />
            </li>
          ))}
        </ol>
      </section>

      <section className="section guide-extra">
        <div>
          <h2>Works well for</h2>
          <ul className="good-for">
            {method.goodFor.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>All the steps</h2>
          <ol className="step-list">
            {method.steps.map((s, i) => (
              <li key={i}>
                <button type="button" className="link-button" aria-current={i === index ? "step" : undefined} onClick={() => goTo(i)}>
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <h2>Other folds</h2>
        <ul className="mini-cards">
          {others.map((m) => (
            <li key={m.id}>
              <Link to={`/fold/${m.id}`} className="mini-card">
                <PantsIllustration shape={m.cover} cropped />
                <span>{m.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
