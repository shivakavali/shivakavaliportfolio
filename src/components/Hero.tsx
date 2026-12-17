import { useState } from "react";
import { Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-16 pt-24 sm:pt-32">
      <p className="font-mono text-sm text-muted">
        {profile.location} · {profile.availability}
      </p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-fg sm:text-xl">{profile.headline}</p>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">{profile.intro}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#work"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-page transition-opacity hover:opacity-90"
        >
          View projects
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="rounded-md border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-line-hover"
        >
          {copied ? "Copied!" : "Copy email"}
        </button>
        <a
          href={profile.github}
          aria-label="GitHub profile"
          target="_blank"
          rel="noreferrer"
          className="rounded-md p-2 text-muted transition-colors hover:text-fg"
        >
          <Github size={20} />
        </a>
        <a
          href={profile.linkedin}
          aria-label="LinkedIn profile"
          target="_blank"
          rel="noreferrer"
          className="rounded-md p-2 text-muted transition-colors hover:text-fg"
        >
          <Linkedin size={20} />
        </a>
      </div>
    </section>
  );
}
