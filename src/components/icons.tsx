import type { Kind } from '../types'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...stroke} aria-hidden="true">
      <path d="M4 6h3l2.2 9.2A2 2 0 0 0 11.1 17h7a2 2 0 0 0 2-1.6L21 9H7.2" />
      <circle cx="11" cy="20" r="1.1" />
      <circle cx="18.5" cy="20" r="1.1" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...stroke} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function RotateIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...stroke} aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v3.5h-3.5" />
    </svg>
  )
}

export function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...stroke} aria-hidden="true">
      <path d="M9.5 6v12M14.5 6v12" />
    </svg>
  )
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...stroke} aria-hidden="true">
      <path d="M8 5.5l10 6.5-10 6.5z" />
    </svg>
  )
}

export function ArrowIcon({ dir = 'right' }: { dir?: 'right' | 'left' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      {...stroke}
      aria-hidden="true"
      style={{ transform: dir === 'left' ? 'scaleX(-1)' : undefined }}
    >
      <path d="M5 12h13M13 6.5l5.5 5.5L13 17.5" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...stroke} aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  )
}

/** Схематичный силуэт предмета — используется в корзине, где 3D был бы избыточен */
export function KindGlyph({ kind }: { kind: Kind }) {
  const paths: Record<Kind, string> = {
    sofa: 'M4 14v-3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M4 14h16v4H4zM7 9V7h10v2',
    armchair: 'M7 15v-5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5M7 15h10v3H7zM6 11v4M18 11v4',
    diningTable: 'M3 10h18M5 10v9M19 10v9M8 10v3h8v-3',
    coffeeTable: 'M4 11h16M12 11v7M8 18h8',
    shelf: 'M6 4h12v16H6zM6 9h12M6 14h12',
    lamp: 'M8 9l4-5 4 5zM12 9v10M8 19h8',
    bed: 'M3 18v-6h18v6M3 12V8h5v4M21 12V8h-5v4M3 18h18',
    dresser: 'M5 5h14v14H5zM5 10h14M5 15h14M10 7.5h4',
  }
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...stroke} aria-hidden="true">
      <path d={paths[kind]} />
    </svg>
  )
}
