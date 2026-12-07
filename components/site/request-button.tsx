'use client'

import type { ReactNode } from 'react'
import { useVitaResortDialogs, type RequestOptions } from '@/components/site/booking-dialogs'

export function RequestButton({ children, className = 'button', options }: { children: ReactNode; className?: string; options?: RequestOptions }) {
  const { openRequest } = useVitaResortDialogs()
  return <button className={className} type="button" onClick={() => openRequest(options)}>{children}</button>
}
