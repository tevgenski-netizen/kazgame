import { Star, Dices, Spade, Club, Crown, Joystick, Diamond } from "lucide-react";

type Game = {
  icon: typeof Dices;
  name: string;
  category: string;
  rtp: string;
  difficulty: "Низкая" | "Средняя" | "Высокая";
  rating: number;
  description: string;
  features: string[];
};

const games: Game[] = [
  {
    icon: Joystick,
    name: "Видеослоты",
    category: "Слоты",
    rtp: "94–98%",
    difficulty: "Низкая",
    rating: 4.8,
    description:
      "Самые популярные игры в любом онлайн-казино. От классических 3-барабанных до современных Megaways с тысячами линий выплат.",
    features: ["Бонусные раунды", "Бесплатные вращения", "Прогрессивные джекпоты"],
  },
  {
    icon: Dices,
    name: "Европейская рулетка",
    category: "Настольные",
    rtp: "97.3%",
    difficulty: "Низкая",
    rating: 4.9,
    description:
      "Классика казино с одним «зеро». Игрок делает ставки на номера, цвет, чёт/нечет или сектора колеса. Самая выгодная разновидность рулетки.",
    features: ["38 типов ставок", "Простые правила", "Высокий RTP"],
  },
  {
    icon: Spade,
    name: "Блэкджек",
    category: "Карточные",
    rtp: "99.5%",
    difficulty: "Средняя",
    rating: 4.9,
    description:
      "Карточная игра против дилера: набрать 21 очко или ближе, чем дилер, не превысив. С базовой стратегией — самый низкий хаус-эдж в казино.",
    features: ["Базовая стратегия", "Сплит и дабл", "Страховка"],
  },
  {
    icon: Club,
    name: "Покер (Texas Hold'em)",
    category: "Карточные",
    rtp: "Зависит от навыка",
    difficulty: "Высокая",
    rating: 4.7,
    description:
      "Самая популярная разновидность покера. Игра против других игроков, где сочетаются математика, психология и стратегия. Бывает кэш-игрой и турнирной.",
    features: ["Кэш-столы", "Турниры (MTT)", "Sit & Go"],
  },
  {
    icon: Diamond,
    name: "Баккара",
    category: "Карточные",
    rtp: "98.9%",
    difficulty: "Низкая",
    rating: 4.6,
    description:
      "Любимая игра high-roller-ов. Простые правила: ставка на «Игрока», «Банкира» или «Ничью». Минимальное преимущество казино — всего 1.06%.",
    features: ["3 типа ставок", "Без принятия решений", "Низкий хаус-эдж"],
  },
  {
    icon: Crown,
    name: "Live-казино",
    category: "Live",
    rtp: "97–99%",
    difficulty: "Средняя",
    rating: 4.8,
    description:
      "Игры с реальными дилерами в прямом эфире. Включают live-рулетку, блэкджек, баккара, Crazy Time и Monopoly Live. Атмосфера настоящего казино онлайн.",
    features: ["Реальные дилеры", "HD-стрим", "Чат с крупье"],
  },
];

const difficultyColor = {
  "Низкая": "text-emerald-400",
  "Средняя": "text-gold",
  "Высокая": "text-rose-400",
};

const GameCard = ({ game }: { game: Game }) => {
  const Icon = game.icon;
  return (
    <article className="group relative rounded-2xl bg-card/60 backdrop-blur border-gold-soft p-7 transition-all duration-500 hover:bg-card hover:shadow-elevated hover:-translate-y-1">
      <div className="flex items-start gap-5 mb-6">
        <div className="shrink-0 grid place-items-center size-16 rounded-xl bg-gradient-mahogany border-gold-soft">
          <Icon className="size-7 text-gold" />
        </div>
        <div className="flex-1">
          <div className="text-[10px] uppercase tracking-widest text-gold/80 mb-1">
            {game.category}
          </div>
          <h3 className="font-display text-2xl font-bold mb-2">{game.name}</h3>
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-3.5 ${
                    i < Math.floor(game.rating) ? "fill-gold text-gold" : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gold">{game.rating}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        {game.description}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-lg bg-brand-deep/60 p-3 border-gold-soft">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            RTP
          </div>
          <div className="font-display text-lg font-bold text-gold-gradient">
            {game.rtp}
          </div>
        </div>
        <div className="rounded-lg bg-brand-deep/60 p-3 border-gold-soft">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            Сложность
          </div>
          <div className={`font-display text-lg font-bold ${difficultyColor[game.difficulty]}`}>
            {game.difficulty}
          </div>
        </div>
      </div>

      <ul className="space-y-1.5">
        {game.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-foreground/85">
            <span className="size-1 rounded-full bg-gold shrink-0" />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
};

export const TopCasinos = () => (
  <section id="games" className="py-24 relative">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
          Каталог · 2026
        </div>
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
          Обзоры популярных <span className="text-gold-gradient italic">казино-игр</span>
        </h2>
        <div className="ornament-divider w-24 mx-auto mb-6" />
        <p className="text-muted-foreground text-lg">
          Подробные обзоры каждой игры: правила, RTP, стратегии, сложность и
          рекомендации редакции.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((g) => (
          <GameCard key={g.name} game={g} />
        ))}
      </div>
    </div>
  </section>
);
