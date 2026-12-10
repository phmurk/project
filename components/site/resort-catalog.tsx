"use client";

import { useMemo, useState } from "react";
import { ResortCard, type Resort } from "@/components/site/resort-card";

export function ResortCatalog({ resorts }: { resorts: Resort[] }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [profile, setProfile] = useState("all");

  const regions = useMemo(
    () => [...new Set(resorts.map((resort) => resort.region))],
    [resorts],
  );

  const profiles = useMemo(
    () => [...new Set(resorts.flatMap((resort) => resort.profiles))].sort(),
    [resorts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("ru");
    return resorts.filter((resort) => {
      const text =
        `${resort.name} ${resort.location} ${resort.region} ${resort.type} ${resort.profiles.join(" ")}`.toLocaleLowerCase(
          "ru",
        );
      const matchesQuery = !q || text.includes(q);
      const matchesRegion = region === "all" || resort.region === region;
      const matchesProfile =
        profile === "all" || resort.profiles.includes(profile);
      return matchesQuery && matchesRegion && matchesProfile;
    });
  }, [query, region, profile, resorts]);

  const hasFilters =
    query.trim() !== "" || region !== "all" || profile !== "all";

  return (
    <>
      <div className="catalog-toolbar">
        <label className="sr-only" htmlFor="resort-search">
          Поиск санатория
        </label>
        <input
          className="catalog-search"
          id="resort-search"
          type="search"
          placeholder="Поиск по названию, городу или профилю"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <label className="sr-only" htmlFor="region-select">
          Регион
        </label>
        <select
          className="catalog-select"
          id="region-select"
          value={region}
          onChange={(event) => setRegion(event.target.value)}
        >
          <option value="all">Все области</option>
          {regions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="profile-select">
          Лечебный профиль
        </label>
        <select
          className="catalog-select"
          id="profile-select"
          value={profile}
          onChange={(event) => setProfile(event.target.value)}
        >
          <option value="all">Все лечебные профили</option>
          {profiles.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <span className="catalog-count" aria-live="polite">
          Найдено: {filtered.length}
        </span>
      </div>

      <div className="card-grid">
        {filtered.length ? (
          filtered.map((resort) => (
            <div key={resort.id} id={`resort-${resort.id}`}>
              <ResortCard resort={resort} />
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>По вашему запросу санатории не найдены.</p>
            {hasFilters && (
              <button
                type="button"
                className="button button-light"
                onClick={() => {
                  setQuery("");
                  setRegion("all");
                  setProfile("all");
                }}
              >
                Сбросить фильтры
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
