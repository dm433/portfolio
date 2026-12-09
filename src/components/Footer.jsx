import Link from "next/link";

const PAGE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Uses", href: "/uses" },
];

export default function Footer({ links }) {
  return (
    <footer className="footer" data-testid="footer">
      <nav className="mb-3" aria-label="Footer navigation">
        <ul className="m-0 flex list-none flex-wrap gap-x-[18px] gap-y-2 p-0">
          {PAGE_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="text-sm text-[color:var(--text-secondary)] transition-colors hover:text-teal-600 dark:hover:text-teal-300"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="footer-links">
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url}>{link.title}</a>
          </li>
        ))}
      </ul>
      <p className="copyright">© {new Date().getFullYear()} Team 0. All rights reserved.</p>
    </footer>
  );
}
