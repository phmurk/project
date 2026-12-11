"use client";

import { useState } from "react";

const milestones = [
  {
    year: "2008",
    label: "Основание сети",
    position: "bottom",
    gridClass: "timeline-card--2008",
    dotX: 16.67,
    waveY: 74,
    text: "Сеть санаторно-курортных учреждений VitaResort была основана в 2008 году с открытия первого санатория в лесной зоне Минской области. С момента основания деятельность сети была ориентирована на сочетание классических методов санаторно-курортного лечения с современными подходами к реабилитации и профилактике заболеваний.",
  },
  {
    year: "2012",
    label: "Единые протоколы",
    position: "top",
    gridClass: "timeline-card--2012",
    dotX: 33.33,
    waveY: 26,
    text: "В состав сети вошёл второй санаторий, специализирующийся на заболеваниях опорно-двигательного аппарата. Это позволило расширить перечень лечебных профилей и начать формирование единых протоколов диагностики и лечения, действующих во всех учреждениях сети.",
  },
  {
    year: "2016",
    label: "Модернизация базы",
    position: "bottom",
    gridClass: "timeline-card--2016",
    dotX: 50,
    waveY: 74,
    text: "Сеть объединяла уже четыре санатория, расположенных в разных климатических зонах. В этот период была проведена модернизация диагностической и физиотерапевтической базы, открыты бальнеологические отделения и спа-центры, внедрены программы реабилитации после перенесённых заболеваний.",
  },
  {
    year: "2020",
    label: "Лицензии и цифровизация",
    position: "top",
    gridClass: "timeline-card--2020",
    dotX: 66.67,
    waveY: 26,
    text: "Сеть прошла процедуру подтверждения медицинских лицензий по всем профилям лечения и расширила штат врачей высшей и первой категории. Одновременно началась работа по цифровизации услуг: были систематизированы данные о лечебных профилях, процедурах и условиях размещения.",
  },
  {
    year: "2026",
    label: "Единая платформа",
    position: "bottom",
    gridClass: "timeline-card--2024",
    dotX: 83.33,
    waveY: 74,
    text: "Сформировалась единая информационная платформа сети, что позволило представить все санатории в цифровом пространстве и обеспечить пользователям доступ к инструментам подбора курорта. На текущий момент сеть VitaResort продолжает развитие в направлении повышения качества медицинского обслуживания и сервиса.",
  },
] as const;

export function HistoryTimeline() {
  const [activeYear, setActiveYear] = useState<string>("2008");

  return (
    <section
      className="section history-section"
      aria-labelledby="history-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Краткая история</div>
            <h2 id="history-title">История сети VitaResort</h2>
          </div>
        </div>

        <div className="timeline-board">
          {/* Карточки в хронологическом порядке (раскладкой вверх/вниз управляет CSS Grid) */}
          {milestones.map((item) => {
            const isActive = activeYear === item.year;
            return (
              <article
                key={item.year}
                className={`timeline-card ${item.gridClass}${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setActiveYear(item.year)}
              >
                <div className="timeline-card-head">
                  <span className="timeline-year">{item.year}</span>
                  <span className="timeline-label">{item.label}</span>
                </div>
                <p>{item.text}</p>
              </article>
            );
          })}

          {/* Горизонтальная волнистая линия между верхним (2012, 2020) и нижним (2008, 2016, 2024) рядами */}
          <div className="timeline-wave-wrap" aria-hidden="true">
            <svg
              className="timeline-wave-svg"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="historyWaveGrad"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#19523e" />
                  <stop offset="50%" stopColor="#319463" />
                  <stop offset="100%" stopColor="#19523e" />
                </linearGradient>
              </defs>

              {/* Волна проходит через (167,74) -> (333,26) -> (500,74) -> (667,26) -> (833,74) */}
              <path
                d="M 0,50 C 60,50 100,74 167,74 C 235,74 265,26 333,26 C 400,26 433,74 500,74 C 567,74 600,26 667,26 C 733,26 767,74 833,74 C 900,74 940,50 1000,50"
                fill="none"
                stroke="url(#historyWaveGrad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div className="timeline-wave-nodes">
              {milestones.map((item) => {
                const isActive = activeYear === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    className={`timeline-node is-${item.position}${isActive ? " is-active" : ""}`}
                    style={{ left: `${item.dotX}%`, top: `${item.waveY}%` }}
                    aria-label={`${item.year} — ${item.label}`}
                    onMouseEnter={() => setActiveYear(item.year)}
                    onFocus={() => setActiveYear(item.year)}
                    onClick={() => setActiveYear(item.year)}
                  >
                    <span className="timeline-dot" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
