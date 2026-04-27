import heroImage from "@/assets/hero-casino.jpg";
import { BookOpen, Dices } from "lucide-react";
import { AnchorLink } from "./AnchorLink";

export const Hero = () => (
  <section id="top" className="relative pt-32 pb-24 overflow-hidden">
    <div className="absolute inset-0 -z-10">
      <img
        src={heroImage}
        alt="Зал казино: рулетка, карты и фишки — обзор популярных азартных игр"
        width={1920}
        height={1080}
        className="w-full h-full object-cover opacity-35"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/70 via-brand-deep/85 to-background" />
    </div>

    <div className="container relative z-10 text-center max-w-5xl animate-fade-in-up">
      <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-gold/30 bg-gold/5">
        <span className="size-2 rounded-full bg-gold animate-pulse" />
        <span className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
          Энциклопедия казино-игр · 2026
        </span>
      </div>

      <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-8">
        Обзоры и правила <span className="text-gold-gradient italic">казино-игр</span>
      </h1>

      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
        Подробные руководства по слотам, рулетке, блэкджеку, покеру и баккара.
        Правила, стратегии, RTP и термины — всё, что нужно знать игроку.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <AnchorLink
          href="#games"
          className="inline-flex items-center gap-2 px-9 py-4 rounded-md bg-gradient-gold text-brand-deep font-semibold shadow-gold hover:scale-[1.02] transition-transform duration-300"
        >
          <Dices className="size-5" />
          Обзоры игр
        </AnchorLink>
        <AnchorLink
          href="#rules"
          className="inline-flex items-center gap-2 px-9 py-4 rounded-md border border-foreground/20 text-foreground font-medium hover:bg-foreground/5 transition-colors duration-300"
        >
          <BookOpen className="size-5" />
          Правила и стратегии
        </AnchorLink>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-gold" />
          <span>40+ обзоров игр</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-gold" />
          <span>Только проверенные правила</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-gold" />
          <span>Глоссарий из 120+ терминов</span>
        </div>
      </div>
    </div>
  </section>
);
