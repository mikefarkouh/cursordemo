import { useState } from "react";
import StatusBar from "./StatusBar";
import { GAME, TEAM_STATS, TICKER } from "../data";
import "./GameCenterScreen.css";

export type VideoMode = "live" | "frozen" | "extendedPaused" | "extendedPlaying" | "provider";

interface Props {
  videoMode: VideoMode;
  dimmed?: boolean;
  timerLabel: string;
  statsHeading: string;
  onPlayExtended?: () => void;
}

function CokeCountPill({ label }: { label: string }) {
  return (
    <div className="coke-count-pill">
      <span className="coke-count-pill__clock">{label}</span>
      <span className="coke-count-pill__sep">—</span>
      <span className="coke-count-pill__from">From</span>
      <img className="coke-count-pill__coke-img" src="/assets/coke_word.png" alt="Coke" />
    </div>
  );
}

function ProviderPill() {
  return (
    <div className="provider-pill">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8" />
      </svg>
      <span>Provider</span>
    </div>
  );
}

function TeamBadge({ team }: { team: typeof GAME.home }) {
  return (
    <div className="team-badge">
      <div
        className="team-badge__crest"
        style={{ background: team.color, boxShadow: `0 4px 12px -3px ${team.colorDark}` }}
      >
        <span>{team.letter}</span>
      </div>
      <div className="team-badge__name">
        <span className="team-badge__seed">{team.seed}</span>
        <span className="team-badge__team">{team.name}</span>
      </div>
    </div>
  );
}

function TntBug() {
  return <div className="tnt-bug">TNT</div>;
}

function Video({ mode, timerLabel, onPlayExtended }: { mode: VideoMode; timerLabel: string; onPlayExtended?: () => void }) {
  // the initial preview, extended "playing", and provider windows all show the still broadcast
  if (mode === "live" || mode === "extendedPlaying" || mode === "provider") {
    return (
      <div className="video video--live">
        <img className="video__still" src="/assets/basketball.png" alt="Live game broadcast" />
        {mode === "live" && (
          <div className="timer-pill">
            <span className="timer-pill__badge">FREE PREVIEW</span>
            <span className="timer-pill__clock">{timerLabel}</span>
          </div>
        )}
        {mode === "extendedPlaying" && <CokeCountPill label={timerLabel} />}
        {mode === "provider" && <ProviderPill />}
      </div>
    );
  }

  // marquee score card (frozen = ended, extendedPaused = waiting for play)
  const frozen = mode === "frozen";
  const canPlay = mode === "extendedPaused";
  return (
    <div className={`video video--marquee ${frozen ? "video--frozen" : ""}`}>
      <div className="marquee__half marquee__half--red">
        <span className="marquee__ghost">{GAME.home.letter}</span>
        <span className="marquee__score">{GAME.home.score}</span>
      </div>
      <div className="marquee__half marquee__half--blue">
        <span className="marquee__ghost">{GAME.away.letter}</span>
        <span className="marquee__score">{GAME.away.score}</span>
      </div>

      <button
        className="marquee__play"
        aria-label="Play"
        onClick={canPlay ? onPlayExtended : undefined}
      >
        <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff" /></svg>
      </button>

      <div className={`marquee__status ${canPlay ? "marquee__status--compact" : ""}`}>
        <i className="dot dot--live" />
        <span>LIVE</span>
        {!canPlay && <span className="marquee__status-sep">{GAME.period} — {GAME.clock}</span>}
      </div>

      <button className="marquee__share" aria-label="Share">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v13M8 7l4-4 4 4M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" /></svg>
      </button>

      {mode === "extendedPaused" && <CokeCountPill label={timerLabel} />}
    </div>
  );
}

export default function GameCenterScreen({ videoMode, dimmed, timerLabel, statsHeading, onPlayExtended }: Props) {
  const [tab, setTab] = useState("STATS");
  const [statSide, setStatSide] = useState<"TEAM" | "PLAYER">("TEAM");

  return (
    <div className={`gc ${dimmed ? "gc--dimmed" : ""}`}>
      <StatusBar />

      <div className="gc__scroll">
        <Video mode={videoMode} timerLabel={timerLabel} onPlayExtended={onPlayExtended} />

        <div className="gc__marqinfo">
          {GAME.round} &nbsp;|&nbsp; {GAME.venue}
        </div>

        <div className="gc__matchup">
          <TeamBadge team={GAME.home} />
          <TntBug />
          <TeamBadge team={GAME.away} />
        </div>

        <div className="gc__tabs">
          {["STATS", "PICKS", "CHAT"].map((t) => (
            <button
              key={t}
              className={`gc__tab ${tab === t ? "gc__tab--active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="gc__toggle">
          <button
            className={`gc__toggle-btn ${statSide === "TEAM" ? "gc__toggle-btn--active" : ""}`}
            onClick={() => setStatSide("TEAM")}
          >
            TEAM
          </button>
          <button
            className={`gc__toggle-btn ${statSide === "PLAYER" ? "gc__toggle-btn--active" : ""}`}
            onClick={() => setStatSide("PLAYER")}
          >
            PLAYER
          </button>
        </div>

        <div className="gc__stats">
          <div className="gc__stats-heading">{statsHeading}</div>
          <div className="gc__stats-teams">
            <span>{GAME.home.name.toUpperCase()}</span>
            <span>{GAME.away.name.toUpperCase()}</span>
          </div>
          {TEAM_STATS.map((row) => (
            <div key={row.label} className="stat-row">
              <div className="stat-row__side">
                <span className="stat-row__val">{row.home}</span>
                <span className="stat-row__sub">{row.homeSub}</span>
              </div>
              <div className="stat-row__label">{row.label}</div>
              <div className="stat-row__side stat-row__side--right">
                <span className="stat-row__val">{row.away}</span>
                <span className="stat-row__sub">{row.awaySub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gc__bottom">
        <div className="gc__ticker">
          <div className="gc__ticker-head">
            <i className="dot dot--live" /> LIVE <span className="chev">⌄</span>
          </div>
          <div className="gc__ticker-row">
            {TICKER.map((g, i) => (
              <div key={i} className="ticker-tile">
                <div className="ticker-tile__status">
                  {g.live && <i className="dot dot--live" />}
                  <span>{g.status}</span>
                  <span className="ticker-tile__net">{g.period}</span>
                </div>
                <div className="ticker-tile__team">
                  <span>{g.team1}</span>
                  <b>{g.score1}</b>
                </div>
                <div className="ticker-tile__team">
                  <span>{g.team2}</span>
                  <b>{g.score2}</b>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gc__sponsors">
          <img src="/assets/coke_logo.svg" alt="Coca-Cola" style={{ width: 64, height: 21 }} />
        </div>

        <div className="gc__homebar" />
      </div>
    </div>
  );
}
