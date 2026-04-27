import { Spade, Dices, Joystick, Club } from "lucide-react";
import { AnchorLink } from "./AnchorLink";

const rules = [
  {
    icon: Spade,
    title: "Правила блэкджека",
    summary: "Цель — набрать 21",
    description:
      "Игрок и дилер получают по 2 карты. Карты 2–10 считаются по номиналу, J/Q/K = 10, туз = 1 или 11. Игрок выбирает Hit (взять карту), Stand (остановиться), Double (удвоить), Split (разделить пару). Перебор (>21) — автоматический проигрыш.",
    points: [
      "Блэкджек (туз + 10) платит 3:2",
      "Дилер обязан брать до 17",
      "Базовая стратегия снижает хаус-эдж до 0.5%",
    ],
  },
  {
    icon: Dices,
    title: "Правила рулетки",
    summary: "Угадайте, где остановится шарик",
    description:
      "Колесо европейской рулетки имеет 37 секторов (0–36). Ставки делятся на внутренние (на конкретные номера) и внешние (красное/чёрное, чёт/нечет, дюжины). После ставок крупье запускает шарик — выигрывает сектор, в котором он остановился.",
    points: [
      "Straight up (один номер): выплата 35:1",
      "Red/Black, Even/Odd: 1:1",
      "Dozen, Column: 2:1",
    ],
  },
  {
    icon: Joystick,
    title: "Как работают слоты",
    summary: "RNG, линии, RTP и волатильность",
    description:
      "Каждое вращение определяется генератором случайных чисел (RNG). Выигрыш формируется при совпадении символов на активной линии выплат. RTP — теоретический процент возврата, волатильность — частота и размер выигрышей.",
    points: [
      "RTP > 96% — хороший показатель",
      "Низкая волатильность = частые мелкие выигрыши",
      "Bonus Buy позволяет купить бонусный раунд",
    ],
  },
  {
    icon: Club,
    title: "Покер: комбинации",
    summary: "От старшей карты до Royal Flush",
    description:
      "В покере 10 комбинаций по силе. Royal Flush (10–A одной масти) — сильнейшая. Далее Straight Flush, Four of a Kind, Full House, Flush, Straight, Three of a Kind, Two Pair, Pair, High Card. Цель — собрать лучшую руку из 5 карт.",
    points: [
      "Pre-flop, Flop, Turn, River — 4 круга торгов",
      "Действия: Fold, Check, Call, Raise, All-in",
      "Position (позиция за столом) — ключевой фактор",
    ],
  },
];

export const Bonuses = () => (
  <section id="rules" className="py-24 bg-gradient-mahogany relative">
    <div className="container">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-32">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Правила игр
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Учимся <span className="text-gold-gradient italic">играть</span> правильно
          </h2>
          <div className="ornament-divider w-20 mb-6" />
          <p className="text-muted-foreground leading-relaxed mb-8">
            Подробные правила популярных казино-игр — без лишней воды.
            Знание правил и базовой стратегии напрямую влияет на ваш RTP.
          </p>
          <AnchorLink
            href="#guide"
            className="inline-flex items-center gap-2 text-gold font-medium hover:gap-3 transition-all duration-300"
          >
            Читать гайд для новичков
            <span aria-hidden>→</span>
          </AnchorLink>
        </div>

        <div className="lg:col-span-8 space-y-5">
          {rules.map(({ icon: Icon, ...r }) => (
            <article
              key={r.title}
              className="rounded-xl p-7 bg-card/50 backdrop-blur border-gold-soft hover:bg-card transition-all duration-500"
            >
              <div className="flex items-start gap-5 mb-4">
                <div className="grid place-items-center size-12 rounded-lg bg-gold/10 border-gold-soft shrink-0">
                  <Icon className="size-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-1">{r.title}</h3>
                  <div className="text-sm text-gold/80 italic">{r.summary}</div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {r.description}
              </p>
              <ul className="grid sm:grid-cols-3 gap-2">
                {r.points.map((p) => (
                  <li
                    key={p}
                    className="text-xs text-foreground/85 px-3 py-2 rounded-md bg-brand-deep/40 border-gold-soft"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
