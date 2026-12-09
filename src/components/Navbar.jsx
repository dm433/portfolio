"use client";

import { usePathname } from "next/navigation";

export default function Navbar({ options }) {
  const pathname = usePathname();

  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <nav className="navbar-pill" data-testid="nav">
      <ul className="navbar-links">
        {options.map((option) => (
          <li key={option.path}>
            <a
              className={`nav-link${isActive(option.path) ? " active" : ""}`}
              href={option.path}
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
              <a href={option.path}>{option.label}</a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
