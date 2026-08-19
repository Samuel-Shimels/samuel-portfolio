import Link from "next/link";

const links = [
  {
    href: "https://www.upwork.com/freelancers/samuels232",
    label: "Upwork",
  },
  { href: "https://www.fiverr.com/s/gDAxkpL", label: "Fiverr" },
  {
    href: "https://github.com/Samuel-Shimels",
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/your-profile",
    label: "LinkedIn",
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-divider bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-lg text-ink">Samuel Shimels</p>
          <p className="mt-1 text-sm text-muted">
            Full-stack developer · Addis Ababa, Ethiopia
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <Link href="/contact" className="transition-colors hover:text-accent">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
