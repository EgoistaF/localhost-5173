/** Типы данных каталога. Один «вид» (kind) = одна 3D-модель в src/three/models.tsx */

export type Kind =
  | 'sofa'
  | 'armchair'
  | 'diningTable'
  | 'coffeeTable'
  | 'shelf'
  | 'lamp'
  | 'bed'
  | 'dresser'

export type Category = 'Диваны' | 'Кресла' | 'Столы' | 'Хранение' | 'Свет' | 'Спальня'

/** Отделка влияет на параметры материала в three.js (шероховатость, блеск, лак) */
export type Finish = 'fabric' | 'velvet' | 'leather' | 'matte' | 'oiled' | 'lacquer'

export interface ColorOption {
  name: string
  hex: string
}

export interface Spec {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  collection: string
  category: Category
  kind: Kind
  price: number
  /** короткая подпись в карточке */
  short: string
  /** описание на странице товара */
  desc: string
  size: string
  specs: Spec[]
  /** цвета обивки / краски корпуса */
  colors: ColorOption[]
  /** доступные варианты отделки */
  finishes: Finish[]
  /** цвет дерева (каркас, ножки, столешница) */
  wood: string
  badge?: string
}

export interface CartLine {
  /** товар + цвет + отделка = отдельная строка корзины */
  key: string
  id: string
  colorName: string
  colorHex: string
  finish: Finish
  qty: number
}
