import { profile } from "../data/portfolio";

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          {profile.name}
        </a>
        <ul className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          {links.map((l) => (
            <li key={l.href} className="hidden sm:block">
              <a href={l.href} className="transition-colors hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              className="rounded-md border border-line px-3 py-1.5 text-fg transition-colors hover:border-line-hover"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
