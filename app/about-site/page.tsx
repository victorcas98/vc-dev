import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About This Site | Victor's Frontend Dev Space",
  description:
    "A Next.js-powered developer blog where Victor, a frontend developer, publishes articles, experiments, and studies on modern web development with React, TypeScript, and Tailwind CSS.",
  keywords: [
    "frontend developer",
    "Next.js blog",
    "React developer",
    "web development articles",
    "TypeScript",
    "frontend studies",
    "Victor frontend developer",
  ],
  openGraph: {
    title: "About This Site | Victor's Frontend Dev Space",
    description:
      "A personal developer blog built with Next.js where Victor shares his frontend studies, projects, and insights on modern web development.",
    type: "website",
  },
};

export default function AboutSitePage() {
  return (
    <main className="mx-auto max-w-5xl px-8 py-16 w-full">
      <h1 className="mb-4 text-6xl text-primary">About This Site</h1>
      <p className="text-border mb-16 text-lg">
        What this space is, why it exists, and what you&apos;ll find here.
      </p>

      <div className="flex flex-col gap-16">
        <section aria-labelledby="what-is-this">
          <h2 id="what-is-this" className="text-3xl text-secondary mb-4">
            What is this site?
          </h2>
          <p className="text-text/80 leading-relaxed text-lg">
            This is a personal development space built with{" "}
            <strong className="text-primary">Next.js</strong> — a place where I
            document my journey as a frontend developer. You&apos;ll find articles
            about technologies I&apos;m learning, UI patterns I&apos;ve explored,
            performance strategies, and anything else that comes up as I grow
            my craft.
          </p>
          <p className="text-text/80 leading-relaxed text-lg mt-4">
            Think of it less as a polished magazine and more as a live notebook:
            evolving, honest, and shaped by real-world practice.
          </p>
        </section>

        <section aria-labelledby="who-built-it">
          <h2 id="who-built-it" className="text-3xl text-secondary mb-4">
            Who built it?
          </h2>
          <p className="text-text/80 leading-relaxed text-lg">
            I&apos;m <strong className="text-primary">Victor</strong>, a frontend
            developer focused on building modern, accessible, and performant web
            interfaces. My main stack revolves around{" "}
            <strong className="text-secondary">React</strong>,{" "}
            <strong className="text-secondary">Next.js</strong>,{" "}
            <strong className="text-secondary">TypeScript</strong>, and{" "}
            <strong className="text-secondary">Tailwind CSS</strong> — the same
            tools used to build the site you&apos;re reading right now.
          </p>
          <p className="text-text/80 leading-relaxed text-lg mt-4">
            Writing helps me solidify what I learn. If something I write also
            helps you, that&apos;s a great bonus.
          </p>
        </section>

        <section aria-labelledby="tech-stack">
          <h2 id="tech-stack" className="text-3xl text-secondary mb-6">
            Built with
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { name: "Next.js", desc: "React framework with App Router" },
              { name: "TypeScript", desc: "Type-safe JavaScript" },
              { name: "Tailwind CSS", desc: "Utility-first styling" },
              { name: "Firebase", desc: "Articles & content storage" },
              { name: "Resend", desc: "Contact form emails" },
              { name: "Vercel", desc: "Deployment & hosting" },
            ].map((tech) => (
              <li
                key={tech.name}
                className="bg-surface rounded-card p-4 flex flex-col gap-1 list-none"
              >
                <span className="text-primary font-semibold">{tech.name}</span>
                <span className="text-text/60 text-sm">{tech.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="what-youll-find">
          <h2 id="what-youll-find" className="text-3xl text-secondary mb-4">
            What you&apos;ll find here
          </h2>
          <ul className="flex flex-col gap-3 text-text/80 text-lg">
            {[
              "Deep dives into React and Next.js concepts",
              "CSS and UI architecture patterns",
              "TypeScript tips from real projects",
              "Performance and accessibility practices",
              "Thoughts on frontend tooling and workflows",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 list-none">
                <span className="text-primary mt-1">—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}