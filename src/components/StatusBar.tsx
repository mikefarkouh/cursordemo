export default function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`statusbar ${dark ? "statusbar--dark" : ""}`}>
      <span className="statusbar__time">9:41</span>
      <div className="statusbar__right">
        <svg width="18" height="11" viewBox="0 0 18 11" aria-hidden>
          <rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" fill="currentColor" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="currentColor" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" fill="currentColor" />
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden>
          <path
            d="M8 2.2c2.1 0 4 .8 5.4 2.1l1.2-1.3C13 1.2 10.6.3 8 .3S3 1.2 1.4 3l1.2 1.3C4 3 5.9 2.2 8 2.2Z"
            fill="currentColor"
          />
          <path
            d="M8 5.5c1.2 0 2.3.5 3.1 1.3l1.2-1.3C11.4 4.4 9.8 3.8 8 3.8s-3.4.6-4.3 1.7l1.2 1.3C5.7 6 6.8 5.5 8 5.5Z"
            fill="currentColor"
          />
          <circle cx="8" cy="9" r="1.5" fill="currentColor" />
        </svg>
        <div className="statusbar__battery">
          <span className="statusbar__battery-body" />
          <span className="statusbar__battery-cap" />
        </div>
      </div>
    </div>
  );
}
