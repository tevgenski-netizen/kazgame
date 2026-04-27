import { Logo } from "./Logo";
import { AnchorLink } from "./AnchorLink";

export const Footer = () => (
  <footer className="border-t border-gold/15 bg-brand-deep">
    <div className="container py-16">
      <div className="grid md:grid-cols-4 gap-10 mb-12">
        <div className="md:col-span-2">
          <Logo />
          <p className="text-sm text-muted-foreground mt-5 max-w-md leading-relaxed">
            Информационный портал об азартных играх. Подробные обзоры, правила,
            стратегии и глоссарий для тех, кто хочет разбираться в индустрии.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-gold mb-4">
            Разделы
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><AnchorLink href="#games" className="hover:text-gold transition-colors">Обзоры игр</AnchorLink></li>
            <li><AnchorLink href="#rules" className="hover:text-gold transition-colors">Правила</AnchorLink></li>
            <li><AnchorLink href="#guide" className="hover:text-gold transition-colors">Гайд для новичков</AnchorLink></li>
            <li><AnchorLink href="#glossary" className="hover:text-gold transition-colors">Глоссарий</AnchorLink></li>
            <li><AnchorLink href="#faq" className="hover:text-gold transition-colors">FAQ</AnchorLink></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-gold mb-4">
            Ответственная игра
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                BeGambleAware.org
              </a>
            </li>
            <li>
              <a href="https://www.gamcare.org.uk" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                GamCare.org.uk
              </a>
            </li>
            <li>
              <a href="https://www.gamblersanonymous.org" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                GamblersAnonymous.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="ornament-divider mb-8" />

      <div className="rounded-lg border border-gold/20 bg-gold/5 p-5 mb-8">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-gold">18+. Играйте ответственно.</strong>{" "}
          Азартные игры могут вызвать зависимость. Материалы сайта носят
          исключительно образовательный и ознакомительный характер. Мы не
          принимаем ставок, не являемся казино и не предлагаем азартных игр.
        </p>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-4 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Casino Encyclopedia. Все права защищены.</div>
        <div className="flex gap-6">
          <AnchorLink href="#faq" className="hover:text-gold transition-colors">
            Политика конфиденциальности
          </AnchorLink>
          <AnchorLink href="#faq" className="hover:text-gold transition-colors">
            Условия использования
          </AnchorLink>
        </div>
      </div>
    </div>
  </footer>
);
