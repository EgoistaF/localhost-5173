import { Color } from 'three'
import { FINISHES } from '../data/products'
import type { Finish } from '../types'

export interface SkinProps {
  color: string
  finish: Finish
}

/** Затемнить/осветлить цвет — для теневых деталей и кромок */
export function shade(hex: string, amount: number): string {
  const c = new Color(hex)
  if (amount >= 0) c.lerp(new Color('#ffffff'), amount)
  else c.lerp(new Color('#000000'), -amount)
  return `#${c.getHexString()}`
}

/** Обивка: лён / велюр / кожа. Велюр получает sheen — подсветку ворса по краю. */
export function Upholstery({ color, finish }: SkinProps) {
  const f = FINISHES[finish] ?? FINISHES.fabric
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={f.roughness}
      metalness={f.metalness}
      sheen={f.sheen}
      sheenColor="#ffffff"
      sheenRoughness={0.55}
      clearcoat={f.clearcoat}
      clearcoatRoughness={0.4}
    />
  )
}

/** Дерево и окрашенный корпус: матовое масло / воск / лак. */
export function Woodwork({ color, finish }: SkinProps) {
  const f = FINISHES[finish] ?? FINISHES.matte
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={Math.min(0.95, f.roughness * 0.9 + 0.05)}
      metalness={f.metalness}
      clearcoat={f.clearcoat}
      clearcoatRoughness={0.25}
      sheen={0}
    />
  )
}

/** Металл опор и фурнитуры */
export function Hardware({ color = '#8d8f90' }: { color?: string }) {
  return <meshStandardMaterial color={color} roughness={0.35} metalness={0.75} />
}
