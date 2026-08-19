import Image from "next/image";
import Link from "next/link";
import { featuredProject } from "@/data/projects";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,165,88,0.18),_transparent_55%),linear-gradient(160deg,#f7f8f6_0%,#eef4f0_45%,#f7f8f6_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(17,17,17,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.04)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <section className="relative mx-auto flex min-h-[calc(100vh-7.5rem)] max-w-5xl flex-col justify-center px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
          Addis Ababa · Top Rated Upwork
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
          Hi, I’m Samuel Shimels.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          Full-stack developer and SMB automation specialist. I help small and
          mid-size businesses choose the right stack and ship systems that
          reduce busywork — not add another tool to babysit.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/work"
            className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-white transition hover:brightness-105"
          >
            See my work
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-md border border-divider bg-surface px-5 text-sm font-medium text-ink transition hover:border-accent/40"
          >
            Get in touch
          </Link>
          <a
            href="https://www.upwork.com/freelancers/samuels232"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center px-2 text-sm font-medium text-muted transition hover:text-accent"
          >
            Upwork · 4.9★ · 100% JSS
          </a>
        </div>

        <article className="mt-16 max-w-xl rounded-xl border border-divider bg-surface/90 p-6 backdrop-blur-sm">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-systems-gray">
            Featured work
          </p>
          {featuredProject.logo ? (
            <Image
              src={featuredProject.logo.src}
              alt={featuredProject.logo.alt}
              width={featuredProject.logo.width}
              height={featuredProject.logo.height}
              className="mt-4 h-10 w-auto"
            />
          ) : null}
          <h2 className="mt-4 font-display text-2xl text-ink">
            {featuredProject.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {featuredProject.summary}
          </p>
          <Link
            href="/work"
            className="mt-4 inline-flex text-sm font-medium text-accent hover:underline"
          >
            View case study
          </Link>
        </article>
      </section>
    </div>
  );
}
