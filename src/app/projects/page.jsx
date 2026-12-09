import ProjectCard from "../../components/ProjectCard";

export const metadata = {
  title: "Portfolio - Projects",
  description: "The projects page of my portfolio.",
};

const projects = [
  {
    name: "OpenClaw Assistant",
    logo: "/next.svg",
    content:
      "A self-hosted AI assistant running on a Mac mini in my house. It manages my calendar and reminders, controls smart-home devices, and keeps watch on the services I care about. Everything runs locally over my own network.",
    link: "https://github.com/CBrisko/openclaw-assistant",
  },
  {
    name: "Magic Mirror",
    logo: "/javascript.png",
    content:
      "A Raspberry Pi and a repurposed display that act as a mirror in my room. They show the weather, my upcoming lift ticket, and the morning bus schedule so I am not scrambling to leave on time.",
    link: "https://github.com/CBrisko/magic-mirror",
  },
  {
    name: "HomeKit Sensor Bridge",
    logo: "/html5.png",
    content:
      "A microcontroller rig with temperature, motion, and door sensors that I bridged into HomeKit. Lights, the garage, and the thermostat now all respond to what the sensors report.",
    link: "https://github.com/CBrisko/homekit-sensor-bridge",
  },
  {
    name: "Cisco Switch Lab",
    logo: "/gt.png",
    content:
      "A home lab built around a Cisco switch: VLANs, trunking, static and dynamic addressing, and basic routing. It is how I turn the network theory from class into something I can break and rebuild.",
    link: "https://github.com/CBrisko/cisco-switch-lab",
  },
];

export default function Projects() {
  return (
    <main className="page">
      <section className="hero projects-hero">
        <h1 className="hero-title">Projects</h1>
        <p className="hero-subtitle">
          Things I have built for school, for work, and for my own house. Most of
          them started because something else was annoying.
        </p>
      </section>

      <section className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </section>
    </main>
  );
}
