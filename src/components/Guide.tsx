const terms = [
  {
    term: "RTP",
    full: "Return to Player",
    text: "Теоретический процент возврата игроку за длинную дистанцию. RTP 96% означает, что из ₽100 ставок казино в среднем возвращает ₽96.",
  },
  {
    term: "House Edge",
    full: "Преимущество казино",
    text: "Обратная сторона RTP. Если RTP = 97%, то house edge = 3%. Чем ниже — тем выгоднее для игрока.",
  },
  {
    term: "Волатильность",
    full: "Variance / Dispersion",
    text: "Характер выплат слота. Низкая — частые мелкие выигрыши. Высокая — редкие, но крупные.",
  },
  {
    term: "Вейджер",
    full: "Wagering requirement",
    text: "Условие отыгрыша бонуса. x30 от ₽1 000 = нужно сделать ставок на ₽30 000, чтобы вывести выигрыш.",
  },
  {
    term: "Hit / Stand",
    full: "Действия в блэкджеке",
    text: "Hit — взять ещё карту. Stand — остановиться на текущем счёте. Базовые решения за столом.",
  },
  {
    term: "All-in",
    full: "Ставка ва-банк",
    text: "В покере: поставить все свои фишки. Если соперник уравнивает — раздача идёт до конца без дальнейших торгов.",
  },
  {
    term: "Megaways",
    full: "Механика слотов",
    text: "Запатентованная механика BTG: до 117 649 способов выплат в одном слоте, переменное число символов на барабанах.",
  },
  {
    term: "Live Dealer",
    full: "Игры с живым крупье",
    text: "Игра в реальном времени с дилером-человеком через видеостриминг. Сочетает онлайн-удобство и атмосферу казино.",
  },
];

const steps = [
  {
    n: "01",
    title: "Изучите правила выбранной игры",
    text: "Никогда не садитесь за стол, не зная правил. Начните с игр с низким хаус-эджем: блэкджек (0.5%), баккара (1.06%), европейская рулетка (2.7%).",
  },
  {
    n: "02",
    title: "Поймите RTP и волатильность",
    text: "Перед запуском слота проверьте RTP в инфо-меню. Хороший показатель — от 96%. Для длинных сессий выбирайте низковолатильные слоты, для охоты на джекпот — высоковолатильные.",
  },
  {
    n: "03",
    title: "Тренируйтесь в демо-режиме",
    text: "Большинство игр доступны бесплатно (Play for Fun). Используйте демо для изучения бонусных функций слотов и отработки стратегии в блэкджеке.",
  },
  {
    n: "04",
    title: "Управляйте банкроллом",
    text: "Правило 1–2%: одна ставка не должна превышать 1–2% от вашего игрового банка. Установите лимиты сессии по времени и проигрышу. Игра — это развлечение, а не источник дохода.",
  },
];

export const Guide = () => (
  <section id="guide" className="py-24">
    <div className="container max-w-6xl">
      <div className="text-center mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
          Гайд для новичков
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Как начать <span className="text-gold-gradient italic">играть</span> грамотно
        </h2>
        <div className="ornament-divider w-24 mx-auto" />
      </div>

      <ol className="space-y-6 mb-20">
        {steps.map((s) => (
          <li
            key={s.n}
            className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 p-7 rounded-xl bg-card/40 border-gold-soft hover:bg-card/70 transition-colors duration-500"
          >
            <div className="font-display text-6xl font-bold text-gold-gradient leading-none">
              {s.n}
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div id="glossary" className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
          Глоссарий
        </div>
        <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Ключевые <span className="text-gold-gradient italic">термины</span>
        </h3>
        <div className="ornament-divider w-20 mx-auto" />
      </div>

      <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {terms.map((t) => (
          <div
            key={t.term}
            className="p-5 rounded-xl bg-card/40 border-gold-soft hover:bg-card/70 transition-colors duration-500"
          >
            <dt className="mb-2">
              <div className="font-display text-xl font-bold text-gold-gradient">
                {t.term}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                {t.full}
              </div>
            </dt>
            <dd className="text-sm text-muted-foreground leading-relaxed">
              {t.text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
