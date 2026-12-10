import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { RequestButton } from "@/components/site/request-button";

export const metadata = {
  title: "Подбор курорта — VitaResort",
  description: "Интерактивный подбор санатория VitaResort.",
};

export default function QuizPage() {
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <Link className="text-link" href="/">
            <ArrowLeft size={15} /> На главную
          </Link>
          <div className="section-kicker" style={{ marginTop: 16 }}>
            Подбор курорта
          </div>
          <h1 className="page-title">Интерактивный квиз</h1>
          <p>
            Раздел в разработке: здесь будет пошаговый подбор санатория по
            профилю, климату и длительности отдыха.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Пока можно выбрать санаторий в каталоге</h2>
              <p>Или оставьте заявку — поможем подобрать курорт вручную.</p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="button button-light" href="/resorts">
                Каталог санаториев <ArrowRight size={15} />
              </Link>
              <RequestButton
                className="button button-ghost"
                options={{ kind: "consultation" }}
              >
                Подобрать с врачом
              </RequestButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
