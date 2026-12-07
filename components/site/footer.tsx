'use client'

import Link from 'next/link'
import { RequestButton } from '@/components/site/request-button'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link className="brand" href="/" aria-label="VitaResort — на главную">
              <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 35C20 23 15 14 6 9c1 12 6 21 14 26Zm0 0c0-13 5-22 14-27-1 12-6 21-14 27Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M20 35V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
              VitaResort
            </Link>
            <p>Сеть мест, где можно замедлиться, восстановить силы и снова почувствовать себя хорошо.</p>
          </div>
          <div><h2 className="footer-heading">Открывайте</h2><div className="footer-links"><Link href="/resorts">Наши санатории</Link><Link href="/services">Оздоровительные программы</Link><Link href="/about">О сети</Link></div></div>
          <div><h2 className="footer-heading">Связаться</h2><div className="footer-links"><a href="tel:+78005553535">8 800 555-35-35</a><a href="mailto:hello@vitaresort.example">hello@vitaresort.example</a><span>Ежедневно, 9:00–21:00</span><RequestButton className="footer-action" options={{ kind: 'consultation' }}>Заказать звонок</RequestButton></div></div>
        </div>
        <div className="footer-bottom">© 2026 VitaResort. Демонстрационный проект сети санаторно-курортных учреждений.</div>
      </div>
    </footer>
  )
}
