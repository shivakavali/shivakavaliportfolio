import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Let's build something reliable.</h2>
      <ul className="mt-8 grid gap-4 text-sm text-muted sm:grid-cols-2">
        <li>
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 transition-colors hover:text-fg">
            <Mail size={16} />
            {profile.email}
          </a>
        </li>
        <li>
          <a
            href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
            className="flex items-center gap-3 transition-colors hover:text-fg"
          >
            <Phone size={16} />
            {profile.phone}
          </a>
        </li>
        <li className="flex items-center gap-3">
          <MapPin size={16} />
          {profile.location}
        </li>
        <li className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-fg">
            <Github size={16} />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-fg">
            <Linkedin size={16} />
            LinkedIn
          </a>
        </li>
      </ul>
      <footer className="mt-24 border-t border-line pt-6 font-mono text-xs text-muted">
        © 2026 {profile.name}
      </footer>
    </section>
  );
}
