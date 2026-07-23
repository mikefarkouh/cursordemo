import { useCallback, useEffect, useMemo, useState } from "react";
import GameCenterScreen, { type VideoMode } from "./components/GameCenterScreen";
import CokeModal from "./components/CokeModal";
import FreePreviewEndedModal from "./components/FreePreviewEndedModal";

type PreviewState = "initial" | "ended" | "extended" | "provider";
type Modal = "coke" | "ended" | null;

const PREVIEW_SECONDS = 10;
const EXTENDED_SECONDS = 30 * 60;

function formatClock(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function readInitial(): { preview: PreviewState; modal: Modal; seconds: number; playing: boolean } {
  const p = new URLSearchParams(window.location.search).get("state");
  switch (p) {
    case "coke":
    case "success":
      return { preview: "ended", modal: "coke", seconds: 0, playing: false };
    case "ended":
      return { preview: "ended", modal: "ended", seconds: 0, playing: false };
    case "extended":
      return { preview: "extended", modal: null, seconds: EXTENDED_SECONDS, playing: false };
    case "playing":
      return { preview: "extended", modal: null, seconds: EXTENDED_SECONDS, playing: true };
    case "provider":
      return { preview: "provider", modal: null, seconds: 0, playing: false };
    default:
      return { preview: "initial", modal: null, seconds: PREVIEW_SECONDS, playing: false };
  }
}

export default function App() {
  const init = readInitial();
  const [previewState, setPreviewState] = useState<PreviewState>(init.preview);
  const [modal, setModal] = useState<Modal>(init.modal);
  const [seconds, setSeconds] = useState(init.seconds);
  // in the extended window the clock is paused until the fan taps play
  const [extendedPlaying, setExtendedPlaying] = useState(init.playing);

  const ticking =
    (previewState === "initial" && seconds > 0) ||
    (previewState === "extended" && extendedPlaying && seconds > 0);

  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [ticking]);

  // expiry of the initial free preview → pop the Coke modal
  useEffect(() => {
    if (previewState === "initial" && seconds === 0) {
      setPreviewState("ended");
      setModal("coke");
    }
  }, [previewState, seconds]);

  const handleExtend = useCallback(() => {
    setModal(null);
    setPreviewState("extended");
    setSeconds(EXTENDED_SECONDS);
    setExtendedPlaying(false);
  }, []);

  const handlePlayExtended = useCallback(() => setExtendedPlaying(true), []);

  const handleProvider = useCallback(() => {
    setModal(null);
    setPreviewState("provider");
  }, []);

  const handleDismissCoke = useCallback(() => setModal("ended"), []);
  const reopenCoke = useCallback(() => setModal("coke"), []);
  const closeEnded = useCallback(() => setModal(null), []);

  const restart = useCallback(() => {
    setPreviewState("initial");
    setModal(null);
    setSeconds(PREVIEW_SECONDS);
    setExtendedPlaying(false);
  }, []);

  const videoMode: VideoMode =
    previewState === "initial"
      ? "live"
      : previewState === "provider"
      ? "provider"
      : previewState === "extended"
      ? extendedPlaying
        ? "extendedPlaying"
        : "extendedPaused"
      : "frozen";

  const statsHeading = previewState === "initial" ? "Team Stats" : "Season Averages";
  const timerLabel = useMemo(() => formatClock(seconds), [seconds]);

  const caption = useMemo(() => {
    if (previewState === "initial") return <>Free preview expires in <b>{seconds}s</b> — then Coca-Cola steps in.</>;
    if (previewState === "provider") return <>Signed in with your <b>TV provider</b> — unlimited streaming unlocked.</>;
    if (previewState === "extended")
      return extendedPlaying ? (
        <>Enjoy <b>30 more minutes</b> of live hoops — the clock is running, from Coke.</>
      ) : (
        <>Tap <b>play</b> to start your extra 30 minutes, presented by Coca-Cola.</>
      );
    if (modal === "coke") return <>Free preview ended. Grab a Coke to keep watching.</>;
    if (modal === "ended") return <>Dismissed the Coke offer? Re-open it from the <b>Coca-Cola tile</b>.</>;
    return <>Free preview ended.</>;
  }, [previewState, modal, seconds, extendedPlaying]);

  const showReopenBar = previewState === "ended" && modal === null;

  return (
    <div className="stage">
      <div className="phone">
        <div className="phone__notch" />
        <div className="phone__screen">
          <GameCenterScreen
            videoMode={videoMode}
            dimmed={previewState === "ended"}
            timerLabel={timerLabel}
            statsHeading={statsHeading}
            onPlayExtended={handlePlayExtended}
          />

          {showReopenBar && (
            <button className="reopen-bar" onClick={() => setModal("ended")}>
              <span className="reopen-bar__dot" />
              Free preview ended — see ways to keep watching
            </button>
          )}

          {modal === "coke" && (
            <CokeModal
              onDismiss={handleDismissCoke}
              onExtend={handleExtend}
              onProvider={handleProvider}
              startSent={new URLSearchParams(window.location.search).get("state") === "success"}
            />
          )}
          {modal === "ended" && (
            <FreePreviewEndedModal onClose={closeEnded} onReopenCoke={reopenCoke} />
          )}
        </div>
      </div>

      <div className="stage__caption">{caption}</div>
      <button className="replay-btn" onClick={restart}>↻ Restart demo</button>
    </div>
  );
}
