const PALETTE = ["#d4af37", "#22c55e", "#a78bfa", "#38bdf8", "#f472b6", "#fb923c", "#34d399"];

export default function Marquee({
  words = ["Build", "Design", "Ship", "Iterate", "Performance", "AI-Assisted", "Accessibility", "TypeScript", "React", "Node.js", "Product Engineering"],
  speed = 30,
}) {
  const loop = [...words, ...words];
  const dot = (i) => PALETTE[i % PALETTE.length];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {loop.map((w, i) => (
          <span key={i} className="marquee-word" style={{ color: dot(i) }}>
            {w}
            <i style={{ background: dot(i) }} />
          </span>
        ))}
      </div>
    </div>
  );
}