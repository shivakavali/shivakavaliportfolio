import { ExternalLink } from "lucide-react";
import { projects } from "../data/portfolio";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="flex flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-hover"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
              {p.status && (
                <span className="whitespace-nowrap rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-emerald-400">
                  {p.status}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">{p.tagline}</p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((tech) => (
                <li key={tech} className="rounded bg-page px-2 py-1 font-mono text-xs text-muted">
                  {tech}
                </li>
              ))}
            </ul>
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm text-fg hover:underline"
            >
              View on GitHub
              <ExternalLink size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
