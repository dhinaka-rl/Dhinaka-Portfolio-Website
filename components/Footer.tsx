import { profile } from "@/data/portfolio";

const SOCIALS = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Email", href: "mailto:hello@dhinakar.dev" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="font-mono text-xs text-mist">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js
          &amp; React Three Fiber.
        </p>
        <div className="flex gap-6">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="font-mono text-xs text-mist transition-colors hover:text-teal"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
