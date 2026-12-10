"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import type { Resort } from "@/lib/resorts";

export function ResortMap({ resorts }: { resorts: Resort[] }) {
  const [hoveredId, setHoveredId] = useState<string>(resorts[0]?.id ?? "");
  const active = resorts.find((r) => r.id === hoveredId) ?? resorts[0];

  if (!resorts.length) return null;

  return (
    <section className="section map-section" aria-labelledby="map-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-kicker">География сети</div>
            <h2 id="map-title">Карта санаториев VitaResort</h2>
          </div>
          <Link className="text-link" href="/resorts">
            Открыть каталог <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="map-layout">
          <div className="map-canvas">
            <svg
              className="belarus-svg"
              viewBox="0 0 680 600"
              role="img"
              aria-label="Интерактивная карта санаториев VitaResort в Беларуси"
            >
              <defs>
                <linearGradient id="byBgGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d3e5ea" />
                  <stop offset="100%" stopColor="#dcebe6" />
                </linearGradient>
                <linearGradient id="byLandGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#c4dbd0" />
                  <stop offset="100%" stopColor="#b2d0c2" />
                </linearGradient>
              </defs>

              <rect width="680" height="600" rx="8" fill="url(#byBgGrad)" />

              {/* Контур Республики Беларусь */}
              <path
                d="M342,68 L398,74 L465,112 L528,136 L556,178 L585,222 L618,266 L612,315 L588,358 L596,412 L572,462 L542,508 L516,542 L458,538 L398,532 L322,526 L248,518 L175,516 L112,504 L82,468 L90,418 L108,376 L92,334 L122,282 L156,248 L195,216 L245,172 L288,122 Z"
                fill="url(#byLandGrad)"
                stroke="#7ea597"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Условные границы областей */}
              <path
                d="M285,126 L310,225 L415,248 L545,205 M310,225 L235,345 L108,376 M235,345 L345,405 L398,532 M345,405 L495,385 L588,358 M415,248 L435,365"
                fill="none"
                stroke="#95b9ab"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.75"
              />

              {/* Реки и водоёмы: Неман, Березина, Днепр, Припять, Нарочь, Браслав */}
              <path
                d="M275,260 Q210,275 150,262"
                fill="none"
                stroke="#6ca9bd"
                strokeWidth="2.2"
                opacity="0.75"
              />
              <path
                d="M420,165 Q460,265 495,385 T515,470"
                fill="none"
                stroke="#6ca9bd"
                strokeWidth="2"
                opacity="0.7"
              />
              <path
                d="M170,485 Q310,492 465,512 T552,518"
                fill="none"
                stroke="#6ca9bd"
                strokeWidth="2.4"
                opacity="0.8"
              />
              <ellipse
                cx="295"
                cy="185"
                rx="16"
                ry="10"
                fill="#77b5c8"
                opacity="0.7"
              />
              <ellipse
                cx="355"
                cy="95"
                rx="18"
                ry="11"
                fill="#77b5c8"
                opacity="0.7"
              />
              <circle cx="215" cy="325" r="8" fill="#77b5c8" opacity="0.75" />

              {/* Минск как ориентир */}
              <circle cx="338" cy="272" r="4" fill="#45605a" opacity="0.65" />
              <text
                x="348"
                y="276"
                fontSize="11.5"
                fill="#45605a"
                fontFamily="Arial, sans-serif"
              >
                Минск
              </text>

              {/* Кликабельные точки санаториев из XML */}
              {resorts.map((resort) => {
                const isActive = active?.id === resort.id;
                const { x, y } = resort.coordinates;
                // Смещаем подпись влево для восточных точек, чтобы не выходила за край карты
                const labelLeft = x > 430;

                return (
                  <Link
                    key={resort.id}
                    href={`/resorts/${resort.id}`}
                    aria-label={`Открыть страницу санатория ${resort.name} (${resort.location})`}
                    className={`map-point${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setHoveredId(resort.id)}
                    onFocus={() => setHoveredId(resort.id)}
                  >
                    {isActive && (
                      <circle
                        cx={x}
                        cy={y}
                        r="18"
                        fill="none"
                        stroke="#1a546b"
                        strokeWidth="1.6"
                        opacity="0.45"
                      />
                    )}
                    <circle
                      className="map-point-dot"
                      cx={x}
                      cy={y}
                      r={isActive ? 9.5 : 7.5}
                      fill={isActive ? "#1a546b" : "#1c4637"}
                      stroke="#ecf3f0"
                      strokeWidth="2.5"
                    />
                    <text
                      className="map-point-label"
                      x={labelLeft ? x - 14 : x + 14}
                      y={y + 4}
                      textAnchor={labelLeft ? "end" : "start"}
                      fontSize="12.5"
                      fontWeight={isActive ? "700" : "600"}
                      fill="#122723"
                    >
                      {resort.name}
                    </text>
                  </Link>
                );
              })}
            </svg>
          </div>

          {active && (
            <aside className="map-preview" aria-live="polite">
              <div className="map-preview-image">
                <img src={active.image} alt={`Санаторий «${active.name}»`} />
              </div>
              <div className="map-preview-body">
                <div className="card-location">
                  <MapPin size={13} aria-hidden="true" />
                  {active.location} · {active.region}
                </div>
                <h3>{active.name}</h3>
                <p>{active.description}</p>
                <div className="map-preview-profiles">
                  {active.profiles.join(" · ")}
                </div>
                <div className="card-bottom">
                  <div className="price">
                    от {Number(active.price).toLocaleString("ru-RU")} BYN{" "}
                    <small>/ сутки</small>
                  </div>
                  <div className="rating">
                    <Star aria-hidden="true" /> {active.rating}
                  </div>
                </div>
                <Link
                  className="button"
                  href={`/resorts/${active.id}`}
                  style={{ marginTop: 16, width: "100%" }}
                >
                  Перейти на страницу санатория{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
