import "./CokeBottle.css";

export default function CokeBottle({ fizzing = false }: { fizzing?: boolean }) {
  return (
    <div className={`coke-bottle ${fizzing ? "coke-bottle--fizz" : ""}`}>
      <div className="coke-bottle__fizz" aria-hidden>
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{ ["--i" as string]: i }} />
        ))}
      </div>

      <div className="coke-bottle__frame">
        <img
          className="coke-bottle__gif"
          src="/assets/coke_bottle.gif"
          alt="Coca-Cola bottle"
          draggable={false}
        />
      </div>
    </div>
  );
}
