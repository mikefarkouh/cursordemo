import "./FreePreviewEndedModal.css";

interface Props {
  onClose: () => void;
  onReopenCoke: () => void;
}

export default function FreePreviewEndedModal({ onClose, onReopenCoke }: Props) {
  return (
    <div className="fpe-root">
      <div className="fpe__backdrop" onClick={onClose} />
      <div className="fpe" role="dialog" aria-modal="true">
        <div className="fpe__header">
          <span className="fpe__handle" />
          <h3 className="fpe__title">FREE PREVIEW ENDED</h3>
          <button className="fpe__close" onClick={onClose} aria-label="Close">
            <svg width="15" height="15" viewBox="0 0 24 24" stroke="#111" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="fpe__tiles">
          {/* Coca-Cola tile — the newly added way back in */}
          <button className="fpe-tile fpe-tile--coke" onClick={onReopenCoke}>
            <div className="fpe-tile__main">
              <div className="fpe-tile__brand fpe-tile__brand--coke">
                <span className="fpe-tile__bottle" aria-hidden>
                  <svg width="14" height="30" viewBox="0 0 14 30"><path d="M5 1h4v3c0 1 2 2 2 5v18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9c0-3 2-4 2-5V1Z" fill="#fff"/><rect x="3" y="14" width="8" height="7" fill="#e61a27"/></svg>
                </span>
                <img className="fpe-tile__wordmark-img" src="/assets/coca_cola_red.png" alt="Coca-Cola" />
              </div>
              <p className="fpe-tile__desc">
                <b>Thirsty?</b> Get an extra 30 min of Free Preview — courtesy of Coke.
              </p>
            </div>
            <span className="fpe-btn fpe-btn--coke">RESUME&nbsp;·&nbsp;FREE</span>
          </button>

          <div className="fpe-tile">
            <div className="fpe-tile__main">
              <div className="fpe-tile__brand">
                <span className="mml-logo">
                  <span className="mml-logo__brackets">▐▌</span>
                  MARCH MADNESS <b>LIVE</b>
                  <span className="mml-logo__brackets">▐▌</span>
                </span>
              </div>
              <p className="fpe-tile__desc">Sign in to your TV provider to watch all games in the March Madness Live app.</p>
            </div>
            <span className="fpe-btn">SIGN IN</span>
          </div>

          <div className="fpe-tile">
            <div className="fpe-tile__main">
              <div className="fpe-tile__brand">
                <span className="hbo-logo">HBO<span>max</span></span>
              </div>
              <p className="fpe-tile__desc">Sign-in or sign-up to stream all TBS, TNT &amp; TruTV games on HBO Max.</p>
            </div>
            <span className="fpe-btn">HBO MAX ↗</span>
          </div>
        </div>

        <div className="fpe__homebar" />
      </div>
    </div>
  );
}
