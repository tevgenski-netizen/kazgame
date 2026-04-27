import { Logo } from "./Logo";
import { AnchorLink } from "./AnchorLink";

const links = [
  { href: "#games", label: "Обзоры игр" },
  { href: "#rules", label: "Правила" },
  { href: "#guide", label: "Гайд" },
  { href: "#glossary", label: "Глоссарий" },
  { href: "#faq", label: "FAQ" },
];

export const Header = () => (
  <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-brand-deep/70 border-b border-gold/15">
    <div className="container flex items-center justify-between h-20">
      <AnchorLink href="#top" className="hover:opacity-90 transition-opacity">
        <Logo />
      </AnchorLink>
      <nav className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <AnchorLink
            key={l.href}
            href={l.href}
            className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors duration-300"
          >
            {l.label}
          </AnchorLink>
        ))}
      </nav>
      <AnchorLink
        href="#games"
        className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-md border border-gold/40 text-gold font-medium text-sm hover:bg-gold hover:text-brand-deep transition-all duration-300"
      >
        К обзорам
      </AnchorLink>
    </div>
  </header>
);
