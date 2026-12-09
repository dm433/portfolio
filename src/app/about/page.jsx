import WorkTimeline from "../../components/WorkTimeline";
import {experiences} from "../../data/experience";

export const metadata = {
  title: "Portfolio - About",
  description: "The about page of my portfolio.",
};


export default function About() {
  return (
    <main className="page">
      <section className="hero">
        <img className="avatar" src={sitePath("/me.png")} alt="Caden Brisko" />
        <h1 className="hero-title">About me</h1>
        <p className="hero-subtitle">
          A short version of who I am and what I am working on.
        </p>
      </section>

      <div className="about-grid">
        <img className="about-photo" src={sitePath("/me.png")} alt="Caden Brisko" />
        <div className="about-body">
          <p>
            I am Caden Brisko, an information technology student at Ensign College
            in Salt Lake City. I spend most of my time learning how networks,
            operating systems, and web development fit together, and then applying
            that to problems I actually have.
          </p>
          <p>
            Most of my personal projects start the same way: something in my house
            or my schedule is annoying, so I build a small tool to fix it. The
            mirror in my room shows the weather and the lift schedule. A sensor on
            my desk reports the temperature to HomeKit. A Mac mini in my house runs
            an assistant that keeps track of my calendar and reminders.
          </p>
          <p>
            Outside of class I work as a shift lead at Café Zupas, and I spent a
            few winters teaching skiing at Snowbasin. Both jobs taught me more
            about patience and communication than any textbook.
          </p>
          <p>
            This portfolio is my class project for CS 220. I am keeping it as a
            living record of what I build, so if something here looks rough, check
            back later.
          </p>
        </div>
      </div>

      <h2 className="section-title">Experience</h2>
      <WorkTimeline experiences={experiences} />
    </main>
  );
}
import { sitePath } from "../../lib/site-path";
