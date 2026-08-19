export type Project = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  href?: string;
  hrefLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "tosa-systems",
    title: "Tosa Systems",
    summary:
      "SMB automation studio and right-stack practice — strategy, systems, and full-stack delivery.",
    body: "I founded Tosa Systems to help small and mid-size businesses choose the right stack and ship systems that cut busywork without adding tool sprawl. The practice covers stack audits, automation, and custom TypeScript apps when a product is the right call.",
    href: "https://github.com/Samuel-Shimels/tosa-systems-strategy",
    hrefLabel: "Strategy repo",
    secondaryHref: "https://www.upwork.com/freelancers/samuels232",
    secondaryLabel: "Hire on Upwork",
    logo: {
      src: "/work/tosa/tosa-systems-logo.png",
      alt: "Tosa Systems",
      width: 220,
      height: 92,
    },
    featured: true,
  },
  {
    slug: "medusa-storefront",
    title: "Medusa e-commerce storefront",
    summary:
      "Custom storefront on Medusa with a Next.js and TypeScript frontend.",
    body: "I built a custom e-commerce storefront on Medusa, with a Next.js and TypeScript frontend, payment-gateway integration, and order management for operators who need more than a theme.",
  },
  {
    slug: "manus",
    title: "Manus production app",
    summary:
      "Full-stack delivery proof — a production app used as a reference architecture for SMB product builds.",
    body: "Manus is a production full-stack app I use as delivery proof and a reference architecture for SMB product work: typed frontend, backend services, and operator-ready UX.",
  },
  {
    slug: "appsheet-automation",
    title: "AppSheet business automation",
    summary:
      "No-code Google AppSheet apps for inventory tracking and field operations.",
    body: "I delivered Google AppSheet applications that automate inventory tracking and field-operations workflows for SMB clients — the right stack when a custom app would be overkill.",
  },
];

export const featuredProject = projects.find((project) => project.featured)!;
