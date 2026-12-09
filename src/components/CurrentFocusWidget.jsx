import Link from "next/link";

export default function CurrentFocusWidget({ title, content, link }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{content}</p>
      <Link
        className="mt-4 inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-teal-200"
        href={link}
      >
        See projects <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
