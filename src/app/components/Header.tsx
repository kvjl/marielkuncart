"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Pages whose top is a light color need dark text.
const lightPages = ["/portfolio", "/about"];

export function Header() {
  const pathname = usePathname();
  const color = lightPages.includes(pathname) ? "text-night" : "text-white";

  return (
    <header
      className={`absolute inset-x-0 top-0 z-20 px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-x-8 ${color}`}
    >
      {/* The homepage already shows her name in large letters. */}
      {pathname === "/" ? (
        <span />
      ) : (
        <Link href="/" className="font-display text-2xl py-1">
          Mariel Kuncar
        </Link>
      )}
      <nav aria-label="Main">
        <ul className="flex gap-6">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-block py-2 border-b-2 ${
                    active
                      ? "border-current"
                      : "border-transparent hover:border-current"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
