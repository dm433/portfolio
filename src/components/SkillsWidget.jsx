import { sitePath } from "../lib/site-path";

export default function SkillsWidget({ title, content, skills }) {
  return (
    <section
      className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900"
      data-testid="skillsWidget"
    >
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white" data-testid="skillsWidgetTitle">{title}</h2>
      <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400" data-testid="skillsWidgetContent">{content}</p>
      <ul className="mt-3">
        {skills.map((skill, index) => (
          <li
            className="border-t border-zinc-100 py-3 first:border-0 dark:border-white/10"
            key={skill.name}
            data-testid={`skillsWidgetItem${index}`}
          >
            <div className="flex items-center gap-3">
              <img
                className="h-6 w-6 shrink-0 object-contain"
                src={sitePath(skill.icon)}
                alt=""
                width="24"
                height="24"
              />
              <span className="min-w-0 flex-1 text-sm font-medium text-zinc-700 dark:text-zinc-200" data-testid={`skillsWidgetItemName${index}`}>
                {skill.name}
              </span>
              <span className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{skill.proficiency}%</span>
            </div>
            <span
              className="mt-2 block h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
              role="meter"
              aria-label={`${skill.name} proficiency`}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={skill.proficiency}
            >
              <span
                className="block h-full rounded-full bg-teal-500 dark:bg-teal-300"
                style={{ width: `${skill.proficiency}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
