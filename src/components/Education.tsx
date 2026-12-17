import { certifications, education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="text-2xl font-semibold tracking-tight">Education & certifications</h2>
      <ul className="mt-8 space-y-6">
        {education.map((e) => (
          <li key={e.school} className="flex flex-col gap-1 border-b border-line pb-6 sm:flex-row sm:justify-between">
            <div>
              <h3 className="font-semibold">{e.degree}</h3>
              <p className="text-sm text-muted">{e.school}</p>
            </div>
            <p className="font-mono text-sm text-muted sm:text-right">
              {e.period} · {e.score}
            </p>
          </li>
        ))}
      </ul>
      <ul className="mt-6 space-y-2 text-sm text-muted">
        {certifications.map((c) => (
          <li key={c.name}>
            {c.name} <span className="font-mono text-xs">({c.date})</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
