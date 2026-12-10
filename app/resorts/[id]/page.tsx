import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Star } from "lucide-react";
import { RequestButton } from "@/components/site/request-button";
import { getResorts } from "@/lib/resorts";

export default async function ResortStubPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resorts = await getResorts();
  const resort = resorts.find((item) => item.id === id);

  if (!resort) {
    notFound();
  }

  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <Link className="text-link" href="/resorts">
            <ArrowLeft size={15} aria-hidden="true" /> Ко всем санаториям
          </Link>
          <div className="section-kicker" style={{ marginTop: 18 }}>
            {resort.region} · {resort.location}
          </div>
          <h1 className="page-title">{resort.name}</h1>
          <p>{resort.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel" style={{ alignItems: "flex-start" }}>
            <div>
              <div
                className="card-location"
                style={{ color: "rgba(232,241,238,0.8)", marginBottom: 8 }}
              >
                <MapPin size={14} aria-hidden="true" /> {resort.type} ·{" "}
                <Star size={14} aria-hidden="true" /> {resort.rating} · от{" "}
                {Number(resort.price).toLocaleString("ru-RU")} BYN / сутки
              </div>
              <h2>Страница санатория в разработке</h2>
              <p>
                Здесь будут лечебные профили ({resort.profiles.join(", ")}),
                перечень процедур, номера, питание, врачи, отзывы и блок «День
                из жизни».
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <RequestButton
                className="button button-light"
                options={{ kind: "booking", resortName: resort.name }}
              >
                Оставить заявку
              </RequestButton>
              <Link className="button button-ghost" href="/">
                На главную
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
