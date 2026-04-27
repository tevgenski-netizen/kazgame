import { Crown } from "lucide-react";

export const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="grid place-items-center size-10 rounded-md bg-gradient-gold shadow-gold">
      <Crown className="size-5 text-brand-deep" strokeWidth={2.5} />
    </div>
    <div className="leading-tight">
      <div className="font-display text-xl font-bold text-gold-gradient">Grand Palace</div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Casino Reviews</div>
    </div>
  </div>
);
