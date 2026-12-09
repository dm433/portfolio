"use client";

import { usePathname } from "next/navigation";
import { sitePath } from "../lib/site-path";

export default function Navbar({ options }) {
  const pathname = usePathname();

  const isActive = (path) => {
    const route = sitePath(path);
    return path === "/" ? pathname === route || pathname === `${route}/` : pathname.startsWith(route);
  };

  return (
    <nav className="navbar-pill" data-testid="nav">
      <ul className="navbar-links">
        {options.map((option) => (
          <li key={option.path}>
            <a
              className={`nav-link${isActive(option.path) ? " active" : ""}`}
              href={sitePath(option.path)}
              aria-current={isActive(option.path) ? "page" : undefined}
            >
              {option.label}
            </a>
          </li>
        ))}
      </ul>

      <details className="nav-menu">
        <summary>Menu</summary>
        <ul className="nav-menu-list">
          {options.map((option) => (
            <li key={option.path}>
              <a href={sitePath(option.path)}>{option.label}</a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
