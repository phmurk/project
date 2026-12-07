import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Resort } from '@/components/site/resort-card'

export async function getResorts(): Promise<Resort[]> {
  const xml = await readFile(path.join(process.cwd(), 'public/data/resorts.xml'), 'utf8')
  return [...xml.matchAll(/<resort id="([^"]+)">([\s\S]*?)<\/resort>/g)].map(([, id, body]) => {
    const value = (tag: string) => body.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`))?.[1]?.trim() ?? ''
    return { id, name: value('name'), region: value('region'), location: value('location'), type: value('type'), rating: value('rating'), price: value('price'), description: value('description'), image: value('image'), accent: value('accent') }
  })
}
