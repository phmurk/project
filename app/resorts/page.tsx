import { ResortCatalog } from "@/components/site/resort-catalog";
import { getResorts } from "@/lib/resorts";

export const metadata = {
  title: "Санатории — VitaResort",
  description:
    "Выберите санаторий VitaResort у моря, в горах или среди природы.",
};

export default async function ResortsPage() {
  const resorts = await getResorts();
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="section-kicker">Курорты России</div>
          <h1 className="page-title">Выберите своё место</h1>
          <p>
            У каждого курорта свой характер. Найдите тот, который подходит
            именно вашему представлению об отдыхе.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ResortCatalog resorts={resorts} />
        </div>
      </section>
    </main>
  );
}
