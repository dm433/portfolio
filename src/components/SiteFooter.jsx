import Link from "next/link";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Uses", href: "/uses" },
];

const SiteFooter = () => (
  <footer
    className="mx-auto max-w-[1100px] border-t border-[color:var(--border-subtle)] px-5 pb-10 pt-7"
    data-testid="siteFooter"
  >
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {LINKS.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-sm text-[color:var(--text-secondary)] transition-colors hover:text-[color:var(--text-primary)]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-sm text-[color:var(--text-faint)]">© 2024 John Doe. All rights reserved.</p>
    </div>
  </footer>
);

export default SiteFooter;
