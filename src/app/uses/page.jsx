export const metadata = {
  title: "Portfolio - Uses",
  description: "Software, hardware, and tools I use for my projects.",
};

const categories = [
  {
    name: "Development tools",
    items: [
      {
        name: "Visual Studio Code",
        logo: "/uses/vscode.svg",
        description:
          "My main editor for React and Next.js projects. I use it for coursework, personal projects, and keeping code organized.",
      },
      {
        name: "Git & GitHub",
        logo: "/uses/github.svg",
        description:
          "I use Git to track changes and GitHub to keep project repositories, share code, and collaborate.",
      },
      {
        name: "Terminal",
        logo: "/uses/terminal.svg",
        description:
          "The terminal is where I start the development server, install project dependencies, and run Git commands.",
      },
    ],
  },
  {
    name: "Design",
    items: [
      {
        name: "Figma",
        logo: "/uses/figma.svg",
        description:
          "I use Figma to study the portfolio designs, plan page layouts, and compare spacing before building them.",
      },
      {
        name: "CSS",
        logo: "/uses/css3.svg",
        description:
          "I write the styles that turn my pages into the layouts I designed, including the responsive breakpoints and dark mode.",
      },
    ],
  },
  {
    name: "Operating systems",
    items: [
      {
        name: "Windows",
        logo: "/uses/windows.svg",
        description:
          "The system I use for my day-to-day coursework and for running the tools I need for class.",
      },
      {
        name: "Apple",
        logo: "/uses/apple.svg",
        description:
          "macOS on the machine that hosts my home server and assistant, keeping those services on my own network.",
      },
      {
        name: "Ubuntu Server",
        logo: "/uses/ubuntu.svg",
        description:
          "The Linux server behind my home projects, running the services that need to stay online on my network.",
      },
    ],
  },
  {
    name: "Hardware",
    items: [
      {
        name: "Raspberry Pi",
        logo: "/uses/raspberry-pi.svg",
        description:
          "This small computer powers projects like my magic mirror, sensors, and home automation experiments.",
      },
      {
        name: "Cisco switch",
        logo: "/uses/cisco.svg",
        description:
          "I use a switch in my home lab to practice VLANs, network addressing, and routing.",
      },
    ],
  },
];

export default function Uses() {
  return (
    <main className="page uses-page">
      <header className="uses-intro">
        <h1 className="uses-title">
          Software I use, gadgets I love, and other things I recommend.
        </h1>
      </header>

      <div className="uses-categories">
        {categories.map((category) => (
          <section className="uses-category" key={category.name}>
            <h2 className="uses-category-title">{category.name}</h2>
            <ul className="uses-list">
              {category.items.map((item) => (
                <li className="uses-item" key={item.name}>
                  <span className="uses-logo-tile">
                    <img
                      className="uses-logo"
                      src={sitePath(item.logo)}
                      alt=""
                      width="32"
                      height="32"
                    />
                  </span>
                  <div className="uses-item-copy">
                    <h3 className="uses-item-title">{item.name}</h3>
                    <p className="uses-item-description">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
import { sitePath } from "../../lib/site-path";

