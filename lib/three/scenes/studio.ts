import { CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import { moneyManagerSite } from '~/data/moneyManagerSite'
import { phoneSpec } from '../devices/phone'
import type { Disposer } from '../geometry'
import { ImageCycler } from '../screens/imageCycler'
import { ScoreboardScreen } from '../screens/scoreboard'
import type { SceneFactory } from '../stage'
import { SceneKit } from './shared'

const slotName = 'studio.phone'
const screenSpec = phoneSpec('ios').screen
const screenshots = moneyManagerSite.screenshots.map((shot) => shot.textureSrc ?? shot.src)

type StudioView = 'home' | 'money-manager' | 'dinkboard'

const rounded = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  color: string
) => {
  context.beginPath()
  context.roundRect(x, y, width, height, radius)
  context.fillStyle = color
  context.fill()
}

const makeScreen = (bin: Disposer, width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Could not create the Mobile Studio screen')
  paint(context)
  const texture = bin.track(new CanvasTexture(canvas))
  texture.colorSpace = SRGBColorSpace
  return bin.track(new MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true }))
}

const width = 540
const height = Math.round(width * screenSpec.height / screenSpec.width)

const launcherTiles = [
  { x: 38, y: 508, width: 220, height: 253, view: 'money-manager', label: 'Money Manager', accent: '#a0f2ca', icon: '#165341' },
  { x: 282, y: 508, width: 220, height: 253, view: 'dinkboard', label: 'DinkBoard', accent: '#d8ff82', icon: '#5b7b13' }
] as const

const paintLauncher = (context: CanvasRenderingContext2D) => {
  context.beginPath()
  context.roundRect(0, 0, width, height, screenSpec.radius / screenSpec.width * width)
  context.clip()
  const background = context.createLinearGradient(0, 0, width, height)
  background.addColorStop(0, '#152939')
  background.addColorStop(0.55, '#101b29')
  background.addColorStop(1, '#090f1a')
  context.fillStyle = background
  context.fillRect(0, 0, width, height)
  rounded(context, 192, 24, 156, 37, 20, '#060810')
  context.font = '600 22px system-ui'
  context.fillStyle = '#a2b7c5'
  context.fillText('RONJIE’S  /  APP LAUNCHER', 42, 196)
  context.font = '700 71px system-ui'
  context.fillStyle = '#f3f5ed'
  context.fillText('Mobile', 38, 298)
  context.fillText('Studio', 38, 376)
  context.font = '400 26px system-ui'
  context.fillStyle = '#a2b7c5'
  context.fillText('Open an app to try it live.', 42, 449)

  for (const tile of launcherTiles) {
    const { x, y, width, height, label, accent, icon } = tile
    rounded(context, x, y, width, height, 28, '#202f41')
    rounded(context, x + 20, y + 22, 78, 78, 20, accent)
    context.strokeStyle = icon
    context.fillStyle = icon
    context.lineWidth = 5
    context.lineCap = 'round'
    if (tile.view === 'money-manager') {
      context.beginPath()
      context.roundRect(x + 37, y + 46, 44, 30, 6)
      context.stroke()
      context.beginPath()
      context.arc(x + 69, y + 61, 4, 0, Math.PI * 2)
      context.fill()
    } else {
      context.beginPath()
      context.roundRect(x + 42, y + 39, 33, 31, 9)
      context.stroke()
      context.beginPath()
      context.moveTo(x + 56, y + 71)
      context.lineTo(x + 53, y + 84)
      context.stroke()
    }
    context.fillStyle = '#f3f5ed'
    context.font = '650 23px system-ui'
    context.fillText(label, x + 18, y + 157)
    context.fillStyle = accent
    context.font = '600 18px system-ui'
    context.fillText('OPEN  ↗', x + 19, y + 214)
  }

  context.fillStyle = '#8094a5'
  context.font = '500 20px system-ui'
  context.fillText('BUILT FOR THE SMALL SCREEN', 40, 1040)
  rounded(context, 195, height - 31, 150, 8, 4, '#6b8492')
}

/** Single device driven by the same app state as the studio's accessible DOM controls. */
export const createStudioScene: SceneFactory = (stage, { emit, score }) => {
  const kit = new SceneKit(stage)
  stage.addRimLights(0x99d3bb, 0x94a4de)
  const launcher = makeScreen(kit.bin, width, height, paintLauncher)
  const homeControl = makeScreen(kit.bin, 270, 78, (context) => {
    rounded(context, 2, 2, 266, 74, 36, '#101a28')
    context.strokeStyle = '#a7bdce'
    context.lineWidth = 2
    context.stroke()
    context.fillStyle = '#f4f6f3'
    context.font = '600 31px system-ui'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText('⌂  Studio', 135, 39)
  })
  const cycler = new ImageCycler(stage, { urls: screenshots, screen: screenSpec }, kit.bin)
  const board = new ScoreboardScreen(
    stage,
    { variant: 'host', cutout: 'island', screen: screenSpec, initial: score.get() },
    kit.bin
  )
  const { actor, display } = kit.phone(
    'ios',
    { frame: 0x7f919b, back: 0x26362e, accent: 0x99d3bb },
    launcher,
    [{ slot: slotName, pose: { yaw: 0.10, pitch: 0.035, roll: -0.028, scale: 0.98 } }],
    { float: { amplitude: 0.014, speed: 0.72 }, spin: 0.1, lift: 0.08, swing: 0.2, parallax: 0.035 }
  )
  // Overlay the projector's bottom margin without displacing or rescaling real app screens.
  const homeButton = new Mesh(
    kit.bin.track(new PlaneGeometry(screenSpec.width * 0.48, screenSpec.height * 0.057)),
    homeControl
  )
  homeButton.position.set(0, -screenSpec.height * 0.452, 0.003)
  homeButton.visible = false
  display.add(homeButton)

  let view: StudioView = 'home'
  let screenshot = 0
  const setView = (next: StudioView, index?: number) => {
    view = next
    if (Number.isInteger(index) && index !== undefined && screenshots.length) {
      screenshot = ((index % screenshots.length) + screenshots.length) % screenshots.length
    }
    display.material = view === 'home' ? launcher : view === 'money-manager' ? cycler.material : board.material
    homeButton.visible = view !== 'home'
    if (view === 'money-manager') cycler.show(screenshot)
    stage.invalidate()
  }

  const unsubscribe = score.subscribe((snapshot) => board.set(snapshot))
  kit.tick((frame) => {
    const imageBusy = cycler.update(frame.dt)
    const boardBusy = board.update(frame.dt)
    return imageBusy || boardBusy
  })
  for (const item of kit.actors) stage.addActor(item)

  return {
    actors: kit.actors,
    slots: (wide) => actor.slots(wide),
    pointer(slot, phase, data) {
      if (slot !== slotName) return
      if (phase !== 'tap') {
        actor.pointer(phase, data)
        return
      }
      if (!actor.onScreen) return
      const uv = stage.screenUv(display, data)
      if (!uv) return
      if (view === 'home') {
        const x = uv.x * width
        const y = (1 - uv.y) * height
        const tile = launcherTiles.find((tile) =>
          x >= tile.x && x <= tile.x + tile.width && y >= tile.y && y <= tile.y + tile.height
        )
        if (tile) {
          setView(tile.view)
          emit('studio-view', tile.view)
        }
      } else if (uv.x >= 0.26 && uv.x <= 0.74 && uv.y >= 0.0195 && uv.y <= 0.0765) {
        setView('home')
        emit('studio-view', 'home')
      } else if (view === 'money-manager' && screenshots.length) {
        setView(view, screenshot + 1)
        emit('studio-screen', screenshot)
      } else if (view === 'dinkboard') {
        const side = board.scoreSideAt(uv)
        if (side) score.score(side)
      }
    },
    command(name, ...args) {
      if (name !== 'studio-view') return
      const [next, index] = args
      if (next === 'home' || next === 'money-manager' || next === 'dinkboard') {
        setView(next, typeof index === 'number' ? index : undefined)
      }
    },
    dispose() {
      unsubscribe()
      kit.dispose()
    }
  }
}
