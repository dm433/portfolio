import { sitePath } from "../lib/site-path";

export default function ProjectCard({ logo, name, content, link }) {
  return (
    <article className="card project-card" data-testid="projectCard">
      <img className="project-logo" src={sitePath(logo)} alt={`${name} logo`} />
      <h2 className="project-title" data-testid="projectCardName">{name}</h2>
      <p className="article-body" data-testid="projectCardContent">{content}</p>
      <a className="article-link" href={link} target="_blank" rel="noreferrer" data-testid="projectCardLink">
        View project →
      </a>
    </article>
  );
}
