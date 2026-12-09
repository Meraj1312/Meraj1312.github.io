"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { profile } from "@/content/profile";

// Tabs are plain links to real routes. The active state is computed on the
// server render too, so the header works with JavaScript disabled.
const TABS = [
  { href: "/", label: "Overview" },
  { href: "/writeups", label: "Write-ups" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  return (
    <header>
      <div className="titlebar">
        <div className="container titlebar-row">
          <div>
            <Link href="/" className="site-name">
              {profile.name}
            </Link>
            <p className="site-title">{profile.title}</p>
          </div>
          <ul className="creds" aria-label="Credentials">
            {profile.credentials.map((c, i) => (
              <li key={c}>
                {c}
                {i < profile.credentials.length - 1 && <span aria-hidden="true"> ·</span>}
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </div>
      <div className="tabs-row">
        <nav aria-label="Main" className="container">
          <ul className="tabs">
            {TABS.map((t) => (
              <li key={t.href}>
                <Link href={t.href} aria-current={isActive(pathname, t.href) ? "page" : undefined}>
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
