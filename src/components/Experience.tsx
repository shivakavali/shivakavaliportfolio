import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
      <ol className="mt-8 space-y-12">
        {experience.map((job) => (
          <li key={job.company + job.period} className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted">{job.period}</p>
            <div>
              <h3 className="font-semibold">{job.role}</h3>
              <p className="text-sm text-muted">{job.company}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
