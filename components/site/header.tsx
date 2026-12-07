'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { RequestButton } from '@/components/site/request-button'

const links = [
  { href: '/', label: 'Главная' },
  { href: '/resorts', label: 'Санатории' },
  { href: '/services', label: 'Программы' },
  { href: '/about', label: 'О VitaResort' },
]

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="VitaResort — на главную" onClick={() => setOpen(false)}>
          <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M20 35C20 23 15 14 6 9c1 12 6 21 14 26Zm0 0c0-13 5-22 14-27-1 12-6 21-14 27Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M20 35V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          VitaResort
        </Link>
        <nav className={`nav-links${open ? ' is-open' : ''}`} aria-label="Основная навигация">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </nav>
        <RequestButton className="header-action" options={{ kind: 'booking' }}>Выбрать санаторий <span aria-hidden="true">↗</span></RequestButton>
        <button className="menu-toggle" type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
