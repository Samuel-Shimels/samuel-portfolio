import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Samuel Shimels — Tosa Systems, Medusa, Manus, and AppSheet automation.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
        Work
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Selected projects
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        I take on stack selection, automation, and full-stack product work for
        SMBs. Tosa Systems is one of those projects — a studio I founded, shown
        here as a case study rather than the name of this site.
      </p>

      <ul className="mt-12 grid gap-6">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="rounded-xl border border-divider bg-surface p-6 transition hover:border-accent/35 sm:p-8"
          >
            {project.logo ? (
              <Image
                src={project.logo.src}
                alt={project.logo.alt}
                width={project.logo.width}
                height={project.logo.height}
                className="mb-5 h-11 w-auto"
              />
            ) : (
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-systems-gray">
                Project
              </p>
            )}
            <h2 className="font-display text-2xl text-ink">{project.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {project.body}
            </p>
            {project.href ? (
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-white transition hover:brightness-105"
                >
                  {project.hrefLabel ?? "View"}
                </a>
                {project.secondaryHref ? (
                  <a
                    href={project.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-md border border-divider px-4 text-sm font-medium text-ink transition hover:border-accent/40"
                  >
                    {project.secondaryLabel ?? "More"}
                  </a>
                ) : null}
              </div>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-white transition hover:brightness-105"
        >
          Discuss a fit
        </Link>
        <a
          href="https://www.upwork.com/freelancers/samuels232"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-md border border-divider bg-surface px-5 text-sm font-medium text-ink transition hover:border-accent/40"
        >
          Hire on Upwork
        </a>
      </div>
    </div>
  );
}
