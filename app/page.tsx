import Link from "next/link";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";
import { ResortCard, type Resort } from "@/components/site/resort-card";
import { RequestButton } from "@/components/site/request-button";
import { getResorts } from "@/lib/resorts";
import { TrustSection } from "@/components/site/trust-section";
import { ResortMap } from "@/components/site/resort-map";
import {
  ReviewsSection,
  type ReviewItem,
} from "@/components/site/reviews-section";
import { FaqSection } from "@/components/site/faq-section";

export default async function HomePage() {
  // const resorts = (await getResorts()).slice(0, 3);
  const allResorts = await getResorts();
  const resorts = allResorts.slice(0, 3);

  const reviews: ReviewItem[] = allResorts.flatMap((resort) =>
    resort.reviews.map((review) => ({
      ...review,
      resortId: resort.id,
      resortName: resort.name,
    })),
  );

  return (
    <main>
      <div className="first-screen">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="eyebrow">Отдых, который возвращает к себе</div>
            <h1 id="hero-title">
              Время жить
              <br />в своём ритме
            </h1>
            <p className="hero-copy">
              Собрали места силы по всей Беларуси — чтобы вы могли
              восстановиться, выдохнуть и почувствовать себя лучше.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="/quiz">
                Найти свой курорт <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link className="button button-ghost" href="/services">
                Наши программы
              </Link>
            </div>
          </div>
          <div className="hero-note">
            <Leaf aria-hidden="true" /> Природа. Забота. Ваше время.
          </div>
        </section>
        <section className="stats" aria-label="VitaResort в цифрах">
          <div className="stats-inner">
            <div className="stat">
              <strong>12</strong>
              <span>курортных мест</span>
            </div>
            <div className="stat">
              <strong>8 400+</strong>
              <span>гостей каждый год</span>
            </div>
            <div className="stat">
              <strong>4,8 / 5</strong>
              <span>средняя оценка</span>
            </div>
            <div className="stat">
              <strong>15 лет</strong>
              <span>бережной заботы</span>
            </div>
          </div>
        </section>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Куда отправимся?</div>
              <h2>Места, где хорошо</h2>
            </div>
            <Link className="text-link" href="/resorts">
              Все санатории <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="card-grid">
            {resorts.map((resort: Resort) => (
              <ResortCard key={resort.id} resort={resort} />
            ))}
          </div>
        </div>
      </section>
      <section className="feature-band">
        <div
          className="feature-image"
          role="img"
          aria-label="Лесной курорт у подножия гор"
        />
        <div className="feature-copy">
          <div className="section-kicker">Забота без спешки</div>
          <h2>
            Отдых начинается
            <br />с внимания к себе
          </h2>
          <p>
            Команда VitaResort поможет выбрать не просто место, а подходящий
            именно вам ритм отдыха — от мягкой перезагрузки до продуманной
            программы восстановления.
          </p>
          <Link className="text-link" href="/about">
            Узнать о VitaResort <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <TrustSection />
      <ResortMap resorts={allResorts} />
      <section className="section start-band">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                Хорошее самочувствие — это просто
              </div>
              <h2>Три причины начать</h2>
            </div>
          </div>
          <div className="steps">
            <article className="step">
              <span>01</span>
              <h3>Подберём место</h3>
              <p>Море, горы или тишина леса — найдём локацию под ваши планы.</p>
            </article>
            <article className="step">
              <span>02</span>
              <h3>Позаботимся о деталях</h3>
              <p>
                Комфортное размещение, внимательная команда и подходящий темп.
              </p>
            </article>
            <article className="step">
              <span>03</span>
              <h3>Вы просто отдыхаете</h3>
              <p>Оставьте повседневные заботы за пределами курорта.</p>
            </article>
          </div>
        </div>
      </section>
      <FaqSection />
      <ReviewsSection reviews={reviews} />
      <section className="section">
        {/* style={{ paddingTop: 0 }} */}
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Пора выбрать своё место</h2>
              <p>Расскажите, каким вы представляете идеальный отдых.</p>
            </div>
            <RequestButton
              className="button button-light"
              options={{ kind: "booking" }}
            >
              Обсудить поездку <Sparkles size={15} aria-hidden="true" />
            </RequestButton>
          </div>
        </div>
      </section>
    </main>
  );
}
