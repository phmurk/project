import { ProgramCard } from "@/components/site/program-card";
import { RequestButton } from "@/components/site/request-button";

export const metadata = {
  title: "Программы отдыха — VitaResort",
  description: "Wellness и восстановительные программы санаториев VitaResort.",
};
const services = [
  {
    title: "Мягкая перезагрузка",
    copy: "Несколько дней тишины, прогулок и приятных ритуалов заботы о себе. Для тех, кому хочется просто выдохнуть.",
    icon: "leaf",
  },
  {
    title: "Энергия движения",
    copy: "Активный отдых в комфортном темпе: маршруты, занятия и время на восстановление между ними.",
    icon: "movement",
  },
  {
    title: "Сон и баланс",
    copy: "Спокойные вечера, расслабляющие практики и мягкий режим, который помогает вернуть привычный ритм сна.",
    icon: "sleep",
  },
  {
    title: "Море внутри",
    copy: "Морской воздух, прогулки по побережью и неспешные дни, наполненные солнцем и свежестью.",
    icon: "sea",
  },
] as const;

export default function ServicesPage() {
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="section-kicker">Ваш темп — главный</div>
          <h1 className="page-title">Программы заботы</h1>
          <p>
            Отдых не обязан быть одинаковым. Выберите направление, которое
            откликается вам сегодня.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="service-grid">
            {services.map(({ title, copy, icon }) => (
              <ProgramCard
                key={title}
                title={title}
                description={copy}
                icon={icon}
              />
            ))}
          </div>
          <div className="steps">
            <article className="step">
              <span>01</span>
              <h3>Расскажите о планах</h3>
              <p>
                Подумайте, чего хочется: тишины, моря или новых впечатлений.
              </p>
            </article>
            <article className="step">
              <span>02</span>
              <h3>Выберите направление</h3>
              <p>Посмотрите курорты и выберите место, которое вам близко.</p>
            </article>
            <article className="step">
              <span>03</span>
              <h3>Оставьте заботы нам</h3>
              <p>Мы поможем сориентироваться и подготовиться к поездке.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Выбрать место для отдыха</h2>
              <p>Пусть забота о себе начнётся с маленького шага.</p>
            </div>
            <RequestButton
              className="button button-light"
              options={{ kind: "booking" }}
            >
              Оставить заявку <span aria-hidden="true">→</span>
            </RequestButton>
          </div>
        </div>
      </section>
    </main>
  );
}
