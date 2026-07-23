import { useEffect, useState } from "react";
import CokeBottle from "./CokeBottle";
import "./CokeModal.css";

interface Props {
  onDismiss: () => void;
  onExtend: () => void;
  onProvider: () => void;
  startSent?: boolean;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CokeModal({ onDismiss, onExtend, onProvider, startSent = false }: Props) {
  const [email, setEmail] = useState(startSent ? "fan@example.com" : "");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(startSent);
  const canSubmit = email.includes("@") && email.includes(".");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(true);
      return;
    }
    setError(false);
    setSent(true);
  }

  // once submitted, briefly acknowledge then drop the fan straight into the watch state
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(onExtend, 1700);
    return () => clearTimeout(t);
  }, [sent, onExtend]);

  return (
    <div className="coke-modal-root">
      <div className="coke-modal__backdrop" onClick={onDismiss} />

      <div className={`coke-modal ${sent ? "coke-modal--sent" : ""}`} role="dialog" aria-modal="true">
        <div className="coke-modal__glow" />
        <div className="coke-modal__fizzy-bg" aria-hidden>
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} style={{ ["--b" as string]: i }} />
          ))}
        </div>

        <div className="coke-modal__topbar">
          <span className="coke-modal__handle" />
          <button className="coke-modal__close" onClick={onDismiss} aria-label="Dismiss">
            <svg width="16" height="16" viewBox="0 0 24 24" stroke="#111" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <img className="coke-modal__wordmark-img" src="/assets/coca_cola_red.png" alt="Coca-Cola" />

        {!sent ? (
          <div className="coke-modal__body">
            <div className="coke-modal__hero">
              <CokeBottle />
            </div>

            <div className="coke-modal__content">
              <div className="coke-modal__kicker">FREE PREVIEW EXPIRED</div>
              <h2 className="coke-modal__headline">
                Fan Work is <em>Thirsty</em> Work
              </h2>
              <p className="coke-modal__slogan">
                Enjoy an extra <b>30 minutes</b> of Free Preview — on us, with a Coke.
              </p>

              <form className="coke-modal__form" onSubmit={handleSubmit}>
                <div className={`coke-field ${error ? "coke-field--error" : ""}`}>
                  <input
                    type="email"
                    inputMode="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(false);
                    }}
                    autoFocus
                  />
                </div>
                {error && <span className="coke-field__msg">Please enter a valid email address.</span>}
                <button
                  type="submit"
                  className="coke-btn coke-btn--primary"
                  disabled={!canSubmit}
                >
                  Unlock 30 more minutes
                </button>
              </form>

              <button className="coke-modal__dismiss" onClick={onProvider}>
                Watch Unlimited with TV Provider
              </button>
              <p className="coke-modal__legal">
                By continuing you agree to receive marketing emails from The Coca-Cola Company. Prototype — no data is stored.
              </p>
            </div>
          </div>
        ) : (
          <div className="coke-modal__success">
            <div className="coke-modal__hero coke-modal__hero--success">
              <CokeBottle fizzing />
            </div>
            <div className="coke-check" aria-hidden>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
            </div>
            <h2 className="coke-modal__headline">You're all set!</h2>
            <p className="coke-modal__slogan">
              Your Free Preview has been extended <b>30 minutes</b> — refreshingly, on Coca-Cola.
            </p>
            <p className="coke-modal__confirm">
              Confirmation sent to <b>{email.trim()}</b>
            </p>
            <div className="coke-modal__returning">
              <span className="coke-modal__spinner" aria-hidden />
              Taking you back to the game…
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
