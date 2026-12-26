// Small repeatable random generator, so the stars land in the same place every build.
function randomFrom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** Flicked-paint stars, like the sky behind the dancers. */
export function Speckles({
  count = 200,
  seed = 7,
  className = "",
}: {
  count?: number;
  seed?: number;
  className?: string;
}) {
  const random = randomFrom(seed);
  const stars = Array.from({ length: count }, () => ({
    x: (random() * 100).toFixed(1),
    y: (random() * 100).toFixed(1),
    r: (0.5 + random() ** 4 * 2.4).toFixed(1),
    opacity: (0.35 + random() * 0.6).toFixed(2),
  }));

  return (
    <svg
      aria-hidden="true"
      className={`absolute pointer-events-none ${className}`}
      fill="#f0c491"
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          opacity={s.opacity}
        />
      ))}
    </svg>
  );
}
