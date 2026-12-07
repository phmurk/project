'use client'

import { ArrowRight, HeartPulse, Leaf, Moon, Waves } from 'lucide-react'
import { useVitaResortDialogs } from '@/components/site/booking-dialogs'

const programIcons = { leaf: Leaf, movement: HeartPulse, sleep: Moon, sea: Waves }
type ProgramCardProps = { title: string; description: string; icon: keyof typeof programIcons }

export function ProgramCard({ title, description, icon }: ProgramCardProps) {
  const { openProgram } = useVitaResortDialogs()
  const Icon = programIcons[icon]
  return (
    <article className="service-card">
      <div className="service-icon"><Icon aria-hidden="true" /></div>
      <h2>{title}</h2>
      <p>{description}</p>
      <button className="text-link program-link" type="button" onClick={() => openProgram({ title, description })}>Подробнее о программе <ArrowRight aria-hidden="true" size={15} /></button>
    </article>
  )
}
