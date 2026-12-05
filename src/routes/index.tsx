import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const TITLE = "Akingbade Ayomide Abiola — Aspiring Web Developer";
const DESCRIPTION =
  "I am a passionate beginner web developer interested in building beautiful, responsive, and user-friendly websites.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-background font-sans text-foreground">
      <div aria-hidden="true" className="bg-hero absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />

      <section className="animate-rise mx-auto w-full max-w-5xl px-6 py-24 sm:px-10 lg:py-32">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-primary-glow" />
          Student Portfolio
        </p>

        <h1 className="text-gradient-name mt-8 font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
          Akingbade Ayomide Abiola
        </h1>

        <p className="mt-6 font-display text-base font-medium text-accent sm:text-xl">
          Aspiring Web Developer <span className="text-muted-foreground">|</span> HTML, CSS &amp;
          JavaScript Learner
        </p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I am a passionate beginner web developer interested in building beautiful, responsive, and
          user-friendly websites.
        </p>

        <div className="mt-10">
          <a
            href="https://github.com/Ayomide-code-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glow group inline-flex items-center gap-3 rounded-full px-8 py-4 font-display text-base font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset-background focus-visible:outline-hidden active:translate-y-0"
          >
            View My Projects
            <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </main>
  );
}
