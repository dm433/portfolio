import { sitePath } from "../lib/site-path";

export default function WorkWidget({ title, content, experiences }) {
  return (
    <section
      className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900"
      data-testid="workWidget"
    >
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white" data-testid="workWidgetTitle">{title}</h2>
      <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400" data-testid="workWidgetContent">{content}</p>
      <ul className="mt-3">
        {experiences.map((experience, index) => (
          <li
            className="flex items-center gap-3 border-t border-zinc-100 py-3 first:border-0 dark:border-white/10"
            key={experience.organization}
            data-testid={`workWidgetItem${index}`}
          >
            <img
              className="h-9 w-9 shrink-0 rounded-lg bg-zinc-50 object-contain p-1 dark:bg-zinc-800"
              src={sitePath(experience.logo)}
              alt={`${experience.organization} logo`}
              width="36"
              height="36"
            />
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100" data-testid={`workWidgetItemTitle${index}`}>
                {experience.organization}
              </h3>
              <div className="mt-0.5 flex flex-wrap gap-x-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                <span data-testid={`workWidgetItemContent${index}`}>{experience.jobTitle}</span>
                <span data-testid={`workWidgetItemDates${index}`}>{experience.startYear} – {experience.endYear || "current"}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
