import { ContactShadows, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentRef,
  type ReactNode,
} from 'react'
import { Box3, Group, Vector3 } from 'three'
import { useInView } from '../lib/useInView'
import type { Finish, Kind } from '../types'
import { FurnitureModel } from './models'

interface Subject {
  kind: Kind
  color: string
  wood: string
  finish: Finish
}

/**
 * Приводит модель к одному размеру и ставит её центр в начало координат.
 * Так один и тот же ракурс камеры одинаково хорошо снимает и торшер, и кровать.
 * Габариты считаются по настоящему bounding box через Box3.
 */
function Fit({
  size = 2,
  fitKey,
  onFit,
  children,
}: {
  size?: number
  fitKey: string
  onFit: (floorY: number) => void
  children: ReactNode
}) {
  const outer = useRef<Group>(null)
  const inner = useRef<Group>(null)
  const invalidate = useThree((s) => s.invalidate)

  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return

    // сбрасываем преобразование, иначе измерим уже отмасштабированную модель
    o.scale.setScalar(1)
    o.position.set(0, 0, 0)
    o.updateMatrixWorld(true)

    const box = new Box3().setFromObject(i)
    const dim = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const max = Math.max(dim.x, dim.y, dim.z) || 1
    const scale = size / max

    o.scale.setScalar(scale)
    o.position.set(-center.x * scale, -center.y * scale, -center.z * scale)
    onFit(-(dim.y / 2) * scale)
    invalidate()
  }, [fitKey, size, onFit, invalidate])

  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  )
}

function Spin({ speed, children }: { speed: number; children: ReactNode }) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * speed
  })
  return <group ref={ref}>{children}</group>
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#ffffff', '#cdc5b4', 0.75]} />
      <directionalLight position={[3.5, 5, 3]} intensity={1.7} />
      <directionalLight position={[-4, 2.5, -2.5]} intensity={0.55} color="#e2eae6" />
      <directionalLight position={[0, 1.5, 5]} intensity={0.3} />
    </>
  )
}

function Scene({
  subject,
  spin,
  controls,
  autoRotate,
  resetSignal,
}: {
  subject: Subject
  spin: number
  controls: boolean
  autoRotate: boolean
  resetSignal: number
}) {
  const [floorY, setFloorY] = useState(-1)
  const onFit = useCallback((y: number) => setFloorY(y), [])
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null)

  useEffect(() => {
    if (resetSignal > 0) controlsRef.current?.reset()
  }, [resetSignal])

  const model = (
    <Fit fitKey={`${subject.kind}`} onFit={onFit}>
      <FurnitureModel kind={subject.kind} color={subject.color} wood={subject.wood} finish={subject.finish} />
    </Fit>
  )

  return (
    <>
      <Lights />
      <Suspense fallback={null}>
        <Spin speed={spin}>{model}</Spin>
      </Suspense>
      <ContactShadows
        position={[0, floorY + 0.002, 0]}
        opacity={0.38}
        scale={7}
        blur={2.6}
        far={3.5}
        resolution={512}
        color="#2b322e"
      />
      {controls && (
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minDistance={2.4}
          maxDistance={7.5}
          minPolarAngle={0.35}
          maxPolarAngle={Math.PI / 2.05}
          autoRotate={autoRotate}
          autoRotateSpeed={0.7}
        />
      )}
    </>
  )
}

/* ------------------------------------------------- большая сцена на странице товара */

export function ProductViewer({
  subject,
  label,
  autoRotate,
  resetSignal = 0,
}: {
  subject: Subject
  label: string
  autoRotate: boolean
  resetSignal?: number
}) {
  return (
    <Canvas
      className="canvas"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [2.5, 1.45, 3.5], fov: 32, near: 0.1, far: 100 }}
      aria-label={`Интерактивная 3D-модель: ${label}. Потяните мышью, чтобы повернуть.`}
    >
      <Scene subject={subject} spin={0} controls autoRotate={autoRotate} resetSignal={resetSignal} />
    </Canvas>
  )
}

/* ------------------------------------------------------------- превью в каталоге */

/**
 * Канвас создаётся только когда карточка появилась в области просмотра,
 * и перерисовывается только под курсором: у браузера лимит на контексты WebGL,
 * а восемь постоянно вращающихся сцен зря грузят видеокарту.
 */
export function ThumbViewer({ subject, label }: { subject: Subject; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>('300px')
  const [hover, setHover] = useState(false)

  return (
    <div
      ref={ref}
      className="thumb"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {inView ? (
        <Canvas
          className="canvas"
          dpr={[1, 1.75]}
          frameloop={hover ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          camera={{ position: [2.7, 1.6, 3.8], fov: 32, near: 0.1, far: 100 }}
          aria-label={`3D-модель: ${label}`}
        >
          <Scene subject={subject} spin={hover ? 0.5 : 0} controls={false} autoRotate={false} resetSignal={0} />
        </Canvas>
      ) : (
        <div className="thumb-placeholder" aria-hidden="true" />
      )}
    </div>
  )
}
