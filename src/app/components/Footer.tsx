import Link from "next/link";

/** The hem of a patchwork skirt, after the dancers' dresses. */
function Hem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 300"
      preserveAspectRatio="xMidYMax slice"
      className="block w-full h-[max(13rem,20vw)]"
    >
      <defs>
        <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle
            cx="7"
            cy="7"
            r="4.5"
            fill="none"
            stroke="#f3a08a"
            strokeWidth="2"
          />
          <circle
            cx="20"
            cy="20"
            r="4.5"
            fill="none"
            stroke="#f3a08a"
            strokeWidth="2"
          />
        </pattern>
        <pattern
          id="leaves"
          width="44"
          height="30"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-14)"
        >
          <path d="M3 11Q12 0 21 9Q11 17 3 11Z" fill="#12333f" />
          <path d="M25 25Q33 13 42 21Q34 31 25 25Z" fill="#12333f" />
        </pattern>
        <pattern
          id="stripes"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <rect width="6" height="16" fill="#2c2f63" />
        </pattern>
      </defs>
      <path
        d="M0 120C240 10 470 20 700 110S1180 150 1440 20V300H0Z"
        fill="#c3201d"
      />
      <path
        d="M0 120C240 10 470 20 700 110S1180 150 1440 20V300H0Z"
        fill="url(#dots)"
      />
      <path
        d="M0 170C220 90 420 70 640 150S1120 230 1440 90V300H0Z"
        fill="#f0dcb4"
      />
      <path
        d="M0 150C200 190 420 90 680 175S1180 235 1440 150V300H0Z"
        fill="#3f7a1d"
      />
      <path
        d="M0 215C260 110 470 160 720 215S1200 230 1440 175V300H0Z"
        fill="#2b7480"
      />
      <path
        d="M0 215C260 110 470 160 720 215S1200 230 1440 175V300H0Z"
        fill="url(#leaves)"
      />
      <path d="M880 300C1040 190 1260 170 1440 205V300Z" fill="#a9a6d6" />
      <path d="M880 300C1040 190 1260 170 1440 205V300Z" fill="url(#stripes)" />
      <path
        d="M-10 262C260 200 520 215 760 262S1220 290 1450 238V310H-10Z"
        fill="#4f5996"
        stroke="#f0762b"
        strokeWidth="9"
      />
    </svg>
  );
}

export function Footer() {
  return (
    // Pulled up so the page's own color shows above the curve of the hem.
    <footer className="relative z-10 -mt-[max(8rem,12vw)] pointer-events-none">
      <Hem />
      <div className="bg-hem -mt-px px-6 md:px-10 pb-10 pt-4 flex flex-wrap items-baseline justify-between gap-4 pointer-events-auto">
        <p>© {new Date().getFullYear()} Mariel Kúncar</p>
        <Link href="/contact" className="underline underline-offset-4">
          Write to Mariel
        </Link>
      </div>
    </footer>
  );
}
