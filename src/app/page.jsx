import Image from "next/image";
import ArticleCard from "../components/ArticleCard";
import CurrentFocusWidget from "../components/CurrentFocusWidget";
import WorkWidget from "../components/WorkWidget";
import SkillsWidget from "../components/SkillsWidget";
import { experiences } from "../data/experience";
import { sitePath } from "../lib/site-path";

export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of my portfolio.",
};

const articles = [
  {
    date: "Nov 2026",
    dateTime: "2026-11",
    title: "Building an AI assistant for my home",
    content:
      "I run a self-hosted assistant on a Mac mini that manages calendars, reminders, smart-home devices, and my course work. Everything stays on my own network instead of going through a cloud service.",
    link: "/projects",
  },
  {
    date: "Oct 2026",
    dateTime: "2026-10",
    title: "A magic mirror for the ski hill",
    content:
      "I turned a Raspberry Pi and a cheap display into a mirror that shows the weather, my lift ticket, and the bus schedule for the next morning, so I can get to the mountain on time.",
    link: "/projects",
  },
  {
    date: "Sep 2026",
    dateTime: "2026-09",
    title: "From Arduino to HomeKit",
    content:
      "I wired sensors to a microcontroller and bridged them into HomeKit, so the lights, garage, and temperature readings all end up in one app I can check from my phone.",
    link: "/projects",
  },
];

const skills = [
  { name: "HTML5", icon: "/html5.png", proficiency: 90 },
  { name: "CSS3", icon: "/css3.png", proficiency: 85 },
  { name: "JavaScript", icon: "/javascript.png", proficiency: 70 },
  { name: "Git & GitHub", icon: "/gt.png", proficiency: 75 },
];

export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-5 pb-16 pt-3 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-10">
      <section className="min-w-0" aria-labelledby="intro-title">
        <div className="mb-12 flex flex-col items-start">
          <img
            className="mb-5 h-14 w-14 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800"
            src={sitePath("/me.png")}
            alt="Caden Brisko"
            width="56"
            height="56"
          />
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">Information technology student</p>
          <h1
            id="intro-title"
            className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl"
          >
            Daniel Mejia
          </h1>
          <p className="mt-4 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            I am an SDET focused on building reliable, high-quality software.
            <br />
            I am expanding my coding skills through hands-on projects.
            <br />
            My goal is to grow into a Software Developer role.
          </p>
          <nav className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label="Profile links">
            <a
              className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300"
              href="https://github.com/dm433"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300"
              href="https://www.linkedin.com/in/dan-mejia/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300"
              href={sitePath("/about")}
            >
              About me
            </a>
          </nav>
        </div>

        <section aria-labelledby="latest-title">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Latest
            </h2>
            <a
              className="text-sm font-medium text-teal-700 transition hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200"
              href={sitePath("/projects")}
            >
              View projects <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10">
            {articles.map((article) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </div>
        </section>
      </section>

      <aside className="min-w-0 space-y-5" aria-label="Portfolio details">
        <CurrentFocusWidget
          title="What I’m doing"
          content="Studying information technology at Ensign College and building practical projects with software, hardware, and home automation."
          link="/projects"
        />
        <WorkWidget title="Work" content="Places where I have worked and learned." experiences={experiences} />
        <SkillsWidget title="Skills" content="Tools I use in coursework and personal projects." skills={skills} />
      </aside>
    </main>
  );
}
