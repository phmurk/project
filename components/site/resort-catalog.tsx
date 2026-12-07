'use client'

import { useMemo, useState } from 'react'
import { ResortCard, type Resort } from '@/components/site/resort-card'

export function ResortCatalog({ resorts }: { resorts: Resort[] }) {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('all')
  const regions = [...new Set(resorts.map((resort) => resort.region))]
  const filtered = useMemo(() => resorts.filter((resort) => {
    const text = `${resort.name} ${resort.location} ${resort.region} ${resort.type}`.toLocaleLowerCase('ru')
    return text.includes(query.trim().toLocaleLowerCase('ru')) && (region === 'all' || resort.region === region)
  }), [query, region, resorts])

  return <>
    <div className="catalog-toolbar">
      <label className="sr-only" htmlFor="resort-search">Поиск санатория</label>
      <input className="catalog-search" id="resort-search" type="search" placeholder="Поиск по названию или региону" value={query} onChange={(event) => setQuery(event.target.value)} />
      <label className="sr-only" htmlFor="region-select">Регион</label>
      <select className="catalog-select" id="region-select" value={region} onChange={(event) => setRegion(event.target.value)}><option value="all">Все регионы</option>{regions.map((item) => <option key={item} value={item}>{item}</option>)}</select>
      <span className="catalog-count" aria-live="polite">Найдено: {filtered.length}</span>
    </div>
    <div className="card-grid">{filtered.length ? filtered.map((resort) => <div key={resort.id} id={`resort-${resort.id}`}><ResortCard resort={resort} /></div>) : <p className="empty-state">По вашему запросу ничего не найдено. Попробуйте изменить поиск.</p>}</div>
  </>
}
