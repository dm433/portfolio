import { Roboto } from "next/font/google";
import Link from "next/link";
import ThemeProvider from "../components/ThemeContext";
import Navbar from "../components/Navbar";
import ThemeSwitcher from "../components/ThemeSwitcher";
import Footer from "../components/Footer";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Caden Brisko — Portfolio",
  description: "Portfolio of Caden Brisko: home, about, projects, and tools I use.",
};

const navOptions = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Uses", path: "/uses" },
];

const footerLinks = [
  { title: "GitHub", url: "https://github.com/CBrisko" },
  { title: "LinkedIn", url: "https://www.linkedin.com/in/caden-brisko/" },
  { title: "Email", url: "mailto:caden.brisko@example.com" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className={roboto.className}>
        <ThemeProvider>
          <header className="mx-auto mb-7 flex w-full max-w-[1100px] items-center justify-between gap-4 px-5 pt-5 sm:px-8 lg:px-10">
            <Link href="/" className="shrink-0 text-sm font-semibold tracking-tight text-zinc-900 dark:text-white" aria-label="Caden Brisko home">
              Caden Brisko<span className="text-teal-600 dark:text-teal-300">.</span>
            </Link>
            <div className="flex items-center gap-3 sm:gap-5">
              <Navbar options={navOptions} />
              <ThemeSwitcher />
            </div>
          </header>
          {children}
          <Footer links={footerLinks} />
        </ThemeProvider>
      </body>
    </html>
  );
}
