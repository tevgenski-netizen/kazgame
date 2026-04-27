import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Что такое RTP и как он рассчитывается?",
    a: "RTP (Return to Player) — теоретический процент возврата игроку за миллионы спинов. Например, RTP 96% означает, что из каждых ₽100, поставленных всеми игроками, казино возвращает в среднем ₽96. Показатель рассчитывается провайдером и проверяется аудиторами (eCOGRA, iTech Labs, GLI).",
  },
  {
    q: "Какая казино-игра самая выгодная для игрока?",
    a: "По чистой математике — блэкджек с базовой стратегией: хаус-эдж всего 0.5%. Далее идут баккара (1.06%), европейская рулетка (2.7%) и слоты с RTP 97%+. Хуже всего — американская рулетка (5.26%) и кено (~25–30%).",
  },
  {
    q: "Что такое волатильность слота?",
    a: "Волатильность (variance) показывает, как часто и в каком размере слот выплачивает выигрыши. Низкая — частые мелкие выплаты, подходит для длинных сессий. Высокая — редкие, но крупные. Средняя — баланс. Указывается в инфо-меню слота или на сайте провайдера.",
  },
  {
    q: "В чём разница между European и American рулеткой?",
    a: "У европейской рулетки 37 секторов (0–36), хаус-эдж 2.7%. У американской — 38 секторов (добавлен «00»), хаус-эдж вдвое выше — 5.26%. Всегда выбирайте европейскую или французскую (с правилом La Partage хаус-эдж падает до 1.35%).",
  },
  {
    q: "Что такое бонусный раунд в слоте?",
    a: "Это специальная мини-игра внутри слота: бесплатные вращения (free spins), pick-and-click, экспандирующиеся вайлды, множители. Запускается выпадением 3+ скаттер-символов. Бонусные раунды формируют большую часть RTP современных слотов.",
  },
  {
    q: "Можно ли играть в казино-игры бесплатно?",
    a: "Да. Большинство онлайн-казино предлагают демо-режим (Play for Fun) с виртуальными фишками. Это лучший способ изучить правила, бонусные функции и протестировать стратегию без риска. Live-игры с дилером в демо-режиме недоступны.",
  },
];

export const FAQ = () => (
  <section id="faq" className="py-24 bg-gradient-mahogany">
    <div className="container max-w-3xl">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
          Часто задаваемые вопросы
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Что важно <span className="text-gold-gradient italic">знать</span>
        </h2>
        <div className="ornament-divider w-24 mx-auto" />
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="rounded-xl bg-card/50 border-gold-soft px-6 backdrop-blur"
          >
            <AccordionTrigger className="font-display text-lg font-semibold text-left hover:text-gold hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
