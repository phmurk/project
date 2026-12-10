"use client";

import { MapPin, Star } from "lucide-react";
import { useVitaResortDialogs } from "@/components/site/booking-dialogs";
export type { Resort } from "@/lib/resorts";
import type { Resort } from "@/lib/resorts";
// export type Resort = {
//   id: string;
//   name: string;
//   region: string;
//   location: string;
//   type: string;
//   rating: string;
//   price: string;
//   description: string;
//   image: string;
//   accent: string;
// };

export function ResortCard({ resort }: { resort: Resort }) {
  const { openResort } = useVitaResortDialogs();
  return (
    <article className="resort-card">
      <div className={`card-image card-image--${resort.accent}`}>
        <img
          src={resort.image}
          alt={`Природа и территория санатория «${resort.name}»`}
        />
        <span className="card-tag">{resort.type}</span>
      </div>
      <div className="card-body">
        <div className="card-location">
          <MapPin aria-hidden="true" size={13} />
          {resort.location} · {resort.region}
        </div>
        <h3>{resort.name}</h3>
        <p>{resort.description}</p>
        <div className="card-bottom">
          <div className="price">
            от {Number(resort.price).toLocaleString("ru-RU")} BYN{" "}
            <small>/ ночь</small>
          </div>
          <div className="rating">
            <Star aria-hidden="true" />
            {resort.rating}
          </div>
        </div>
        <button
          className="text-link"
          type="button"
          aria-label={`Узнать о санатории ${resort.name}`}
          onClick={() => openResort(resort)}
        >
          Подробнее <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
