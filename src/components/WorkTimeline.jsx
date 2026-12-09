import { sitePath } from "../lib/site-path";

// A vertical timeline of jobs, newest first.
// Takes the same `experiences` list as WorkWidget, so pages can share one data array.
// Each item may also have an optional `description`.
export default function WorkTimeline({ experiences, limit }) {
  const items = limit ? experiences.slice(0, limit) : experiences;

  return (
    <ol
      className="relative ml-2 space-y-8 border-l-2 border-zinc-200 pl-8 dark:border-white/10"
      data-testid="workTimeline"
    >
      {items.map((experience, index) => (
        <li className="relative" data-testid={`workTimelineItem${index}`} key={experience.organization}>
          <span
            aria-hidden="true"
            className="absolute -left-[2.6rem] top-1 h-4 w-4 rounded-full border-[3px] border-white bg-teal-600 dark:border-zinc-950 dark:bg-teal-300"
          />
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <time dateTime={experience.startYear}>{experience.startYear}</time> –{" "}
            {experience.endYear && experience.endYear !== "current" ? (
              <time dateTime={experience.endYear}>{experience.endYear}</time>
            ) : (
              "Present"
            )}
          </p>
          <div className="mt-2 flex items-center gap-3">
            {experience.logo && (
              <img
                alt=""
                className="h-9 w-9 shrink-0 rounded-lg bg-zinc-50 object-contain p-1 dark:bg-zinc-800"
                height="36"
                src={sitePath(experience.logo)}
                width="36"
              />
            )}
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-snug text-zinc-950 dark:text-white">
                {experience.jobTitle}
              </h3>
              <p className="text-sm font-medium text-teal-700 dark:text-teal-300">{experience.organization}</p>
            </div>
          </div>
          {experience.description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {experience.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
