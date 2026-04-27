import { MouseEvent } from "react";

type Props = {
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

/**
 * Кликабельная ссылка-якорь, которая корректно работает
 * как в HashRouter, так и в обычной навигации.
 * Плавно скроллит к секции по id.
 */
export const AnchorLink = ({ href, className, children, ariaLabel }: Props) => {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    if (!id || id === "top") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 80; // header offset
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
};
