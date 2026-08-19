import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Samuel Shimels — full-stack developer and SMB automation specialist in Addis Ababa, Ethiopia.",
};

const certifications = [
  "Google AppSheet",
  "IBM Full Stack Software Developer",
  "TypeScript / Next.js",
  "Google Data Analytics",
  "IBM Data Science",
  "AI Agents & Agentic Workflows",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
        About
      </p>
      <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-start">
        <Image
          src="/samuel.jpg"
          alt="Samuel Shimels"
          width={160}
          height={160}
          className="h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40"
          priority
        />
        <div>
          <h1 className="max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Samuel Shimels
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            I’m a full-stack developer and SMB automation specialist based in
            Addis Ababa, Ethiopia. I’m Top Rated on Upwork with a 4.9★ rating
            and 100% Job Success Score (
            <a
              href="https://www.upwork.com/freelancers/samuels232"
              className="text-accent underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              samuels232
            </a>
            ). I help owners pick the right tools and ship systems they can
            actually run.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 border-t border-divider pt-10 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl text-ink">What I care about</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Clarity over novelty. Durable integrations. Interfaces operators can
            actually use. I treat stack selection as a product decision, not a
            shopping list — sometimes that’s AppSheet, sometimes a custom
            Next.js app.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-ink">Where I work</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Remote-first with clients worldwide, rooted in Addis Ababa.
            Available on{" "}
            <a
              href="https://www.upwork.com/freelancers/samuels232"
              className="text-accent underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Upwork
            </a>{" "}
            and{" "}
            <a
              href="https://www.fiverr.com/s/gDAxkpL"
              className="text-accent underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fiverr
            </a>
            . I also founded{" "}
            <a href="/work" className="text-accent underline-offset-2 hover:underline">
              Tosa Systems
            </a>
            , which appears here as a project — this site is my personal
            portfolio.
          </p>
        </div>
      </div>

      <div className="mt-12 border-t border-divider pt-10">
        <h2 className="font-display text-2xl text-ink">Certifications</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {certifications.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-divider bg-surface px-4 py-3 text-sm text-ink"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
