import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { metrics } from "./data/portfolio";

export default function App() {
    return (
        <div className="min-h-screen bg-page font-sans text-fg antialiased">
            <Nav />
            <main>
                <Hero />
                <div className="mx-auto max-w-5xl px-6">
                    <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-line md:grid-cols-4">
                        {metrics.map((m, i) => (
                            <div
                                key={m.label}
                                className={`p-6 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line md:border-b-0" : ""} ${i < 3 ? "md:border-r md:border-line" : "md:border-r-0"}`}
                            >
                                <dt className="font-mono text-xl font-medium tracking-tight sm:text-2xl">
                                    {m.value}
                                </dt>
                                <dd className="mt-1 text-xs text-muted">
                                    {m.label}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <Work />
                <Experience />
                <Skills />
                <Education />
                <Contact />
            </main>
        </div>
    );
}
