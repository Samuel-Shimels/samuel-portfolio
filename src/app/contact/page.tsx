import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Samuel Shimels for full-stack development and SMB automation work.",
};

const channels = [
  {
    label: "Email",
    href: "mailto:samuelshimels3@gmail.com",
    detail: "samuelshimels3@gmail.com",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/samuels232",
    detail: "Hire for project work",
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/s/gDAxkpL",
    detail: "Packages & quick starts",
  },
  {
    label: "GitHub",
    href: "https://github.com/Samuel-Shimels",
    detail: "Samuel-Shimels",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-profile",
    detail: "Placeholder — update with your profile URL",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
        Contact
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Let’s build the right system
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Tell me the workflow you’re trying to fix, the tools you already use,
        and what “done” looks like. I’m based in Addis Ababa and available
        worldwide.
      </p>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <li key={channel.label}>
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-divider bg-surface p-5 transition hover:border-accent/40"
            >
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-systems-gray">
                {channel.label}
              </p>
              <p className="mt-2 font-display text-xl text-ink">
                {channel.detail}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
