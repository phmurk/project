"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Compass,
  ReceiptText,
  ShieldCheck,
  Stethoscope,
  Trees,
} from "lucide-react";

const trustItems = [
  {
    num: "01",
    title: "Единые стандарты лечения",
    text: "Все санатории сети работают по единым протоколам диагностики и лечения. Программы оздоровления разрабатываются с учётом индивидуальных показаний и противопоказаний, а эффективность процедур подтверждается медицинскими лицензиями.",
    Icon: ShieldCheck,
  },
  {
    num: "02",
    title: "Собственная медицинская база",
    text: "В распоряжении сети находятся современные диагностические и физиотерапевтические кабинеты, кабинеты лечебной физической культуры, бальнеологические отделения и спа-центры. Оборудование регулярно обновляется в соответствии с актуальными стандартами.",
    Icon: Activity,
  },
  {
    num: "03",
    title: "Врачи высшей и первой категории",
    text: "Медицинское сопровождение гостей осуществляют врачи с профильной квалификацией и опытом работы в санаторно-курортной сфере. Персональный лечащий врач назначается каждому гостю на весь период пребывания.",
    Icon: Stethoscope,
  },
  {
    num: "04",
    title: "Индивидуальный подбор курорта",
    text: "Специальный инструмент на сайте позволяет подобрать санаторий по профилю заболевания, предпочтениям по региону и условиям проживания. Рекомендация формируется на основе ответов пользователя и данных о лечебных профилях учреждений сети.",
    Icon: Compass,
  },
  {
    num: "05",
    title: "Прозрачные условия и цены",
    text: "Стоимость проживания и лечения указана в карточке каждого санатория. В описание включены перечень процедур, входящих в стоимость, условия питания и категории номеров. Сравнение санаториев по ключевым параметрам доступно на одной странице.",
    Icon: ReceiptText,
  },
  {
    num: "06",
    title: "Природа и комфорт",
    text: "Санатории сети расположены в экологически чистых зонах — в лесных массивах, на берегах водоёмов и в курортных регионах. Инфраструктура включает прогулочные маршруты, терренкур, открытые и закрытые бассейны, а также зоны отдыха для всей семьи.",
    Icon: Trees,
  },
];

export function TrustSection() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const [row1Visible, setRow1Visible] = useState(false);
  const [row2Visible, setRow2Visible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === row1Ref.current) setRow1Visible(true);
          if (entry.target === row2Ref.current) setRow2Visible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18 },
    );

    if (row1Ref.current) observer.observe(row1Ref.current);
    if (row2Ref.current) observer.observe(row2Ref.current);

    return () => observer.disconnect();
  }, []);

  const firstRow = trustItems.slice(0, 3);
  const secondRow = trustItems.slice(3, 6);

  return (
    <section className="section trust-section" aria-labelledby="trust-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Подход сети VitaResort</div>
            <h2 id="trust-title">Почему нам доверяют</h2>
            <p className="trust-desc">
              Сеть санаторно-курортных учреждений VitaResort объединяет
              санатории различного лечебного профиля и обеспечивает единые
              стандарты медицинского обслуживания, размещения и сервиса.
            </p>
          </div>
        </div>

        <div className="trust-rows">
          <div
            ref={row1Ref}
            className={`trust-grid trust-row--from-right${row1Visible ? " is-visible" : ""}`}
          >
            {firstRow.map(({ num, title, text, Icon }) => (
              <article key={num} className="trust-card">
                <div className="trust-card-head">
                  <span className="trust-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="trust-num">{num}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div
            ref={row2Ref}
            className={`trust-grid trust-row--from-left${row2Visible ? " is-visible" : ""}`}
          >
            {secondRow.map(({ num, title, text, Icon }) => (
              <article key={num} className="trust-card">
                <div className="trust-card-head">
                  <span className="trust-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="trust-num">{num}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
