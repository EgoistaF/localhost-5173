import { RoundedBox } from '@react-three/drei'
import type { JSX } from 'react'
import { DoubleSide } from 'three'
import type { Finish, Kind } from '../types'
import { Hardware, shade, Upholstery, Woodwork } from './materials'

/**
 * Все модели собраны кодом из примитивов three.js — ни одного внешнего файла .glb.
 * Единица измерения — метр: модель дивана действительно 2,18 м в ширину.
 * Каждая модель стоит «на полу», то есть её нижняя точка находится на y = 0.
 */

export interface ModelProps {
  /** цвет обивки или окрашенного корпуса */
  color: string
  /** цвет дерева: ножки, каркас, столешница */
  wood: string
  finish: Finish
}

/** Точёная ножка с развалом наружу */
function Leg({
  x,
  z,
  height = 0.2,
  top = 0.022,
  bottom = 0.032,
  splay = 0,
  color,
  finish,
}: {
  x: number
  z: number
  height?: number
  top?: number
  bottom?: number
  splay?: number
  color: string
  finish: Finish
}) {
  return (
    <mesh
      position={[x, height / 2, z]}
      rotation={[Math.sign(z) * splay, 0, -Math.sign(x) * splay]}
      castShadow
    >
      <cylinderGeometry args={[top, bottom, height, 14]} />
      <Woodwork color={color} finish={finish} />
    </mesh>
  )
}

/* ------------------------------------------------------------------ диван */

function Sofa({ color, wood, finish }: ModelProps) {
  const seatX = [-0.69, 0, 0.69]
  return (
    <group>
      {[-0.95, 0.95].map((x) =>
        [-0.36, 0.36].map((z) => (
          <Leg key={`${x}:${z}`} x={x} z={z} height={0.14} top={0.03} bottom={0.038} color={wood} finish="oiled" />
        )),
      )}

      {/* основание */}
      <RoundedBox args={[2.18, 0.18, 0.94]} radius={0.05} smoothness={4} position={[0, 0.23, 0]} castShadow>
        <Upholstery color={shade(color, -0.06)} finish={finish} />
      </RoundedBox>

      {/* подушки сиденья */}
      {seatX.map((x) => (
        <RoundedBox key={`seat${x}`} args={[0.66, 0.18, 0.84]} radius={0.06} smoothness={4} position={[x, 0.41, 0.02]} castShadow>
          <Upholstery color={color} finish={finish} />
        </RoundedBox>
      ))}

      {/* спинка */}
      <RoundedBox args={[2.18, 0.5, 0.14]} radius={0.05} smoothness={4} position={[0, 0.6, -0.4]} rotation={[-0.09, 0, 0]} castShadow>
        <Upholstery color={shade(color, -0.06)} finish={finish} />
      </RoundedBox>
      {seatX.map((x) => (
        <RoundedBox
          key={`back${x}`}
          args={[0.66, 0.4, 0.16]}
          radius={0.06}
          smoothness={4}
          position={[x, 0.58, -0.31]}
          rotation={[-0.16, 0, 0]}
          castShadow
        >
          <Upholstery color={color} finish={finish} />
        </RoundedBox>
      ))}

      {/* подлокотники */}
      {[-1.01, 1.01].map((x) => (
        <RoundedBox key={`arm${x}`} args={[0.16, 0.42, 0.94]} radius={0.06} smoothness={4} position={[x, 0.44, 0]} castShadow>
          <Upholstery color={shade(color, -0.03)} finish={finish} />
        </RoundedBox>
      ))}
    </group>
  )
}

/* ----------------------------------------------------------------- кресло */

function Armchair({ color, wood, finish }: ModelProps) {
  return (
    <group>
      {[-0.33, 0.33].map((x) =>
        [-0.3, 0.3].map((z) => (
          <Leg key={`${x}:${z}`} x={x} z={z} height={0.2} splay={0.08} color={wood} finish="oiled" />
        )),
      )}

      <RoundedBox args={[0.78, 0.16, 0.76]} radius={0.05} smoothness={4} position={[0, 0.28, 0]} castShadow>
        <Upholstery color={shade(color, -0.07)} finish={finish} />
      </RoundedBox>
      <RoundedBox args={[0.7, 0.12, 0.68]} radius={0.05} smoothness={4} position={[0, 0.42, 0.02]} castShadow>
        <Upholstery color={color} finish={finish} />
      </RoundedBox>
      <RoundedBox args={[0.78, 0.58, 0.13]} radius={0.05} smoothness={4} position={[0, 0.6, -0.3]} rotation={[-0.14, 0, 0]} castShadow>
        <Upholstery color={color} finish={finish} />
      </RoundedBox>
      {[-0.335, 0.335].map((x) => (
        <RoundedBox key={x} args={[0.12, 0.24, 0.7]} radius={0.05} smoothness={4} position={[x, 0.46, 0]} castShadow>
          <Upholstery color={shade(color, -0.04)} finish={finish} />
        </RoundedBox>
      ))}
    </group>
  )
}

/* ---------------------------------------------------------- обеденный стол */

function DiningTable({ color, wood, finish }: ModelProps) {
  return (
    <group>
      {/* столешница */}
      <RoundedBox args={[1.8, 0.05, 0.92]} radius={0.015} smoothness={3} position={[0, 0.755, 0]} castShadow>
        <Woodwork color={color} finish={finish} />
      </RoundedBox>

      {/* подстолье */}
      {[-0.4, 0.4].map((z) => (
        <mesh key={`long${z}`} position={[0, 0.69, z]} castShadow>
          <boxGeometry args={[1.58, 0.08, 0.05]} />
          <Woodwork color={shade(wood, -0.1)} finish={finish} />
        </mesh>
      ))}
      {[-0.78, 0.78].map((x) => (
        <mesh key={`short${x}`} position={[x, 0.69, 0]} castShadow>
          <boxGeometry args={[0.05, 0.08, 0.78]} />
          <Woodwork color={shade(wood, -0.1)} finish={finish} />
        </mesh>
      ))}

      {/* ножки */}
      {[-0.81, 0.81].map((x) =>
        [-0.4, 0.4].map((z) => (
          <RoundedBox key={`${x}:${z}`} args={[0.08, 0.73, 0.08]} radius={0.012} smoothness={3} position={[x, 0.365, z]} castShadow>
            <Woodwork color={wood} finish={finish} />
          </RoundedBox>
        )),
      )}
    </group>
  )
}

/* -------------------------------------------------------- журнальный столик */

function CoffeeTable({ color, wood, finish }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.045, 56]} />
        <Woodwork color={color} finish={finish} />
      </mesh>
      <mesh position={[0, 0.375, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.01, 56]} />
        <Woodwork color={shade(color, -0.25)} finish={finish} />
      </mesh>
      <mesh position={[0, 0.195, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.37, 28]} />
        <Hardware color={wood} />
      </mesh>
      <mesh position={[0, 0.015, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.3, 0.03, 44]} />
        <Hardware color={wood} />
      </mesh>
    </group>
  )
}

/* --------------------------------------------------------------- стеллаж */

function Shelf({ color, wood, finish }: ModelProps) {
  const boards = [0.3, 0.72, 1.14, 1.56, 1.705]
  return (
    <group>
      {[-0.4, 0.4].map((x) =>
        [-0.13, 0.13].map((z) => (
          <Leg key={`${x}:${z}`} x={x} z={z} height={0.14} top={0.02} bottom={0.026} color={wood} finish="matte" />
        )),
      )}

      {/* боковины */}
      {[-0.43, 0.43].map((x) => (
        <mesh key={x} position={[x, 0.93, 0]} castShadow>
          <boxGeometry args={[0.035, 1.58, 0.34]} />
          <Woodwork color={wood} finish={finish} />
        </mesh>
      ))}

      {/* полки */}
      {boards.map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[0.825, 0.03, 0.34]} />
          <Woodwork color={shade(wood, 0.05)} finish={finish} />
        </mesh>
      ))}

      {/* окрашенная задняя стенка — акцент */}
      <mesh position={[0, 0.93, -0.163]}>
        <boxGeometry args={[0.825, 1.42, 0.012]} />
        <Woodwork color={color} finish={finish} />
      </mesh>
    </group>
  )
}

/* ---------------------------------------------------------------- торшер */

function Lamp({ color, wood, finish }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.0125, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.025, 44]} />
        <Hardware color={wood} />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow>
        <cylinderGeometry args={[0.014, 0.014, 1.3, 18]} />
        <Hardware color={wood} />
      </mesh>
      {/* диммер */}
      <mesh position={[0, 0.34, 0.016]}>
        <boxGeometry args={[0.026, 0.07, 0.02]} />
        <Hardware color={shade(wood, -0.3)} />
      </mesh>

      {/* абажур: открытый цилиндр, виден с двух сторон */}
      <mesh position={[0, 1.46, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.22, 0.3, 48, 1, true]} />
        <meshPhysicalMaterial
          color={color}
          side={DoubleSide}
          roughness={finish === 'fabric' ? 0.92 : 0.7}
          transmission={0.12}
          thickness={0.3}
          sheen={0.3}
          sheenColor="#fff4e2"
        />
      </mesh>
      <mesh position={[0, 1.605, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.012, 48]} />
        <Woodwork color={shade(color, -0.1)} finish="matte" />
      </mesh>

      {/* рассеиватель и источник света */}
      <mesh position={[0, 1.34, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.012, 48]} />
        <meshStandardMaterial color="#fff2da" emissive="#ffd9a0" emissiveIntensity={1.6} roughness={0.9} />
      </mesh>
      <pointLight position={[0, 1.35, 0]} intensity={3.5} distance={3.2} decay={1.6} color="#ffd8a3" />
    </group>
  )
}

/* --------------------------------------------------------------- кровать */

function Bed({ color, wood, finish }: ModelProps) {
  return (
    <group>
      {[-0.78, 0.78].map((x) =>
        [-0.95, 0.95].map((z) => (
          <Leg key={`${x}:${z}`} x={x} z={z} height={0.16} top={0.03} bottom={0.036} color={wood} finish="oiled" />
        )),
      )}

      {/* царга */}
      <RoundedBox args={[1.7, 0.22, 2.08]} radius={0.04} smoothness={3} position={[0, 0.27, 0]} castShadow>
        <Upholstery color={shade(color, -0.08)} finish={finish} />
      </RoundedBox>

      {/* матрас */}
      <RoundedBox args={[1.62, 0.24, 1.98]} radius={0.06} smoothness={4} position={[0, 0.5, 0]} castShadow>
        <meshPhysicalMaterial color="#f4f0e7" roughness={0.9} sheen={0.2} sheenColor="#ffffff" />
      </RoundedBox>

      {/* изголовье */}
      <RoundedBox args={[1.72, 0.62, 0.14]} radius={0.06} smoothness={4} position={[0, 0.61, -1.02]} castShadow>
        <Upholstery color={color} finish={finish} />
      </RoundedBox>

      {/* подушки */}
      {[-0.36, 0.36].map((x) => (
        <RoundedBox key={x} args={[0.62, 0.16, 0.38]} radius={0.07} smoothness={4} position={[x, 0.69, -0.72]} rotation={[-0.25, 0, 0]} castShadow>
          <Upholstery color={shade(color, 0.3)} finish={finish} />
        </RoundedBox>
      ))}

      {/* покрывало, спадающее по бокам */}
      <RoundedBox args={[1.72, 0.16, 0.98]} radius={0.07} smoothness={4} position={[0, 0.6, 0.45]} castShadow>
        <Upholstery color={shade(color, -0.18)} finish={finish} />
      </RoundedBox>
    </group>
  )
}

/* ----------------------------------------------------------------- комод */

function Dresser({ color, wood, finish }: ModelProps) {
  const drawers = [0.245, 0.45, 0.655]
  return (
    <group>
      {[-0.5, 0.5].map((x) =>
        [-0.16, 0.16].map((z) => (
          <Leg key={`${x}:${z}`} x={x} z={z} height={0.14} top={0.022} bottom={0.03} splay={0.1} color={wood} finish="oiled" />
        )),
      )}

      {/* корпус */}
      <mesh position={[0, 0.46, 0]} castShadow>
        <boxGeometry args={[1.2, 0.64, 0.45]} />
        <Woodwork color={shade(color, -0.12)} finish={finish} />
      </mesh>

      {/* фасады ящиков */}
      {drawers.map((y) => (
        <group key={y}>
          <RoundedBox args={[1.14, 0.195, 0.028]} radius={0.008} smoothness={3} position={[0, y, 0.238]} castShadow>
            <Woodwork color={color} finish={finish} />
          </RoundedBox>
          {/* проточка вместо ручки */}
          <mesh position={[0, y - 0.082, 0.248]}>
            <boxGeometry args={[0.46, 0.014, 0.016]} />
            <Woodwork color={shade(color, -0.45)} finish="matte" />
          </mesh>
        </group>
      ))}

      {/* столешница с небольшим напуском */}
      <mesh position={[0, 0.795, 0]} castShadow>
        <boxGeometry args={[1.24, 0.032, 0.47]} />
        <Woodwork color={wood} finish={finish} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------ переключатель */

const MODELS: Record<Kind, (props: ModelProps) => JSX.Element> = {
  sofa: Sofa,
  armchair: Armchair,
  diningTable: DiningTable,
  coffeeTable: CoffeeTable,
  shelf: Shelf,
  lamp: Lamp,
  bed: Bed,
  dresser: Dresser,
}

/** Рисует модель нужного вида. Новый вид мебели = новый компонент + строка в MODELS. */
export function FurnitureModel({ kind, ...props }: ModelProps & { kind: Kind }) {
  const Model = MODELS[kind] ?? Sofa
  return <Model {...props} />
}
