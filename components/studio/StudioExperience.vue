<template>
  <main class="studio-shell relative mx-auto max-w-6xl px-5 pb-10 pt-5 sm:px-8 lg:pt-8">
    <nav class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/10" aria-label="Portfolio">
      <NuxtLink class="studio-link font-semibold" to="/">← Portfolio</NuxtLink>
      <div class="flex gap-2 sm:gap-5">
        <NuxtLink class="studio-link" to="/projects">All projects</NuxtLink>
        <a class="studio-link" href="/resume.pdf">Résumé ↗</a>
      </div>
    </nav>

    <div class="grid items-center gap-6 pt-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10 lg:pt-10">
      <header class="lg:col-start-1 lg:row-start-1 lg:self-end">
        <p class="ui-eyebrow">Ronjie Diafante Man-on</p>
        <h1 class="mt-4 text-5xl font-semibold leading-[0.97] tracking-[-0.065em] text-white sm:text-7xl">Mobile<br class="hidden lg:block" /> Studio<span class="text-[#70efc1]">.</span></h1>
        <p class="mt-4 max-w-[30rem] text-base leading-relaxed text-slate-300 sm:text-lg">
          Open an app to try it. Use the phone or the controls below.
        </p>
      </header>

      <div class="studio-dock relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div aria-hidden="true" class="studio-glow pointer-events-none absolute inset-0" />
        <div class="relative flex min-h-14 items-center justify-between gap-3 px-4 pt-3 sm:px-6">
          <p class="studio-label">Demo device</p>
          <StageMotionToggle v-if="phoneIsLive" />
        </div>

        <StageSlot id="studio.phone" class="studio-phone relative z-10 mx-auto">
          <DeviceFrame variant="ios" tone="graphite">
            <div ref="fallback" class="relative h-full" :inert="phoneIsLive || undefined">
              <div v-if="view === 'home'" class="studio-launcher relative h-full">
                <div class="absolute left-[8%] top-[15%]">
                  <p class="studio-device-label">Ronjie’s / App launcher</p>
                  <p class="mt-3 text-[13cqw] font-bold leading-[0.98] tracking-tight text-[#f3f5ed]">Mobile<br />Studio</p>
                  <p class="mt-3 text-[4.8cqw] text-[#a2b7c5]">Open an app to try it live.</p>
                </div>
                <div class="absolute left-[7%] right-[7%] top-[45%] grid grid-cols-2 gap-[6%]">
                  <button v-for="app in apps" :key="app.id" class="studio-icon-button" type="button" @click="chooseFromPhone(app.id)">
                    <span class="studio-icon" :class="'studio-icon--' + app.id" aria-hidden="true">{{ app.mark }}</span>
                    <span>{{ app.name }}</span>
                    <span class="studio-icon-open" aria-hidden="true">OPEN ↗</span>
                  </button>
                </div>
                <p class="studio-device-label absolute bottom-[7%] left-[8%]">Built for the small screen</p>
                <span class="absolute bottom-[2%] left-[36%] h-[3px] w-[28%] rounded bg-[#6b8492]" aria-hidden="true" />
              </div>

              <button v-else-if="view === 'money-manager' && shot" type="button" class="block h-full w-full" aria-label="Next Money Manager screen on the phone" @click="stepScreen(1)">
                <img class="h-full w-full object-cover object-top" :key="shot.id" :src="shot.textureSrc ?? shot.src" :alt="shot.alt" width="718" height="1600" />
              </button>

              <DinkBoardScoreboard
                v-else-if="view === 'dinkboard'"
                :score="scoreState"
                :interactive="!phoneIsLive"
                @point="stage?.score.score($event)"
              />
              <button v-if="view !== 'home'" type="button" class="studio-phone-home" @click="chooseFromPhone('home')">
                <span aria-hidden="true">⌂</span> Studio
              </button>
            </div>
          </DeviceFrame>
        </StageSlot>
        <div class="relative pb-3 text-center sm:pb-4">
          <span class="studio-label">{{ phoneIsLive ? 'Interactive 3D' : 'Standard view' }}</span>
        </div>
      </div>

      <section class="relative lg:col-start-1 lg:row-start-2 lg:self-start" aria-labelledby="controls-title">
        <h2 id="controls-title" class="studio-label mb-3">App controls</h2>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Open an app">
          <button ref="homeButton" type="button" class="studio-control" :aria-pressed="view === 'home'" @click="setView('home')">Home</button>
          <button
            v-for="app in apps"
            :key="app.id"
            type="button"
            class="studio-control"
            :aria-pressed="view === app.id"
            @click="setView(app.id)"
          >{{ app.name }}</button>
        </div>

        <div class="mt-4 border-t border-white/10 pt-4">
          <p ref="viewStatus" aria-live="polite" aria-atomic="true" tabindex="-1" class="text-sm font-medium text-slate-100">
            <template v-if="view === 'money-manager'">{{ shot?.title }} · {{ activeIndex + 1 }} of {{ screens.length }}</template>
            <template v-else-if="view === 'dinkboard'">Demo score: Home {{ scoreState.home }}, Away {{ scoreState.away }}</template>
            <template v-else>Choose Money Manager or DinkBoard to get started.</template>
          </p>
          <div v-if="view === 'money-manager'" class="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Money Manager screenshots">
            <button type="button" class="studio-control" @click="stepScreen(-1)">← Previous</button>
            <button type="button" class="studio-control" @click="stepScreen(1)">Next →</button>
          </div>
          <div v-else-if="view === 'dinkboard'" class="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="DinkBoard scoring">
            <button type="button" class="studio-control" @click="stage?.score.score('home')">Home +1</button>
            <button type="button" class="studio-control" @click="stage?.score.score('away')">Away +1</button>
            <button type="button" class="studio-control" :aria-disabled="!scoreState.canUndo" @click="undo">Undo</button>
          </div>
          <NuxtLink v-if="view !== 'home'" class="studio-link mt-2 text-[#92f0d2]" :to="'/' + view">
            About {{ view === 'money-manager' ? 'Money Manager' : 'DinkBoard' }} →
          </NuxtLink>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import DeviceFrame from '~/components/stage/DeviceFrame.vue'
import StageSlot from '~/components/stage/StageSlot.vue'
import StageMotionToggle from '~/components/stage/StageMotionToggle.vue'
import DinkBoardScoreboard from '~/components/dinkboard/DinkBoardScoreboard.vue'
import { moneyManagerSite } from '~/data/moneyManagerSite'
import { INITIAL_SCORE } from '~/lib/scoreStore'

const apps = [
  { id: 'money-manager', mark: 'M', name: 'Money Manager' },
  { id: 'dinkboard', mark: 'D', name: 'DinkBoard' },
] as const
type StudioView = 'home' | (typeof apps)[number]['id']

const stage = useStage()
const view = ref<StudioView>('home')
const activeIndex = ref(0)
const screens = moneyManagerSite.screenshots
const shot = computed(() => screens[activeIndex.value])
const scoreState = computed(() => stage?.scoreState.value ?? INITIAL_SCORE)
const phoneIsLive = computed(() => !!stage?.liveSlots.value.has('studio.phone'))
const viewStatus = ref<HTMLElement | null>(null)
const fallback = ref<HTMLElement | null>(null)
const homeButton = ref<HTMLButtonElement | null>(null)

const isView = (value: unknown): value is StudioView =>
  value === 'home' || value === 'money-manager' || value === 'dinkboard'

function syncStage() {
  stage?.command('studio-view', view.value, activeIndex.value)
}

function setView(next: StudioView) {
  view.value = next
  syncStage()
}

async function chooseFromPhone(next: StudioView) {
  setView(next)
  await nextTick()
  viewStatus.value?.focus({ preventScroll: true })
}

function stepScreen(delta: number) {
  if (!screens.length) return
  activeIndex.value = (activeIndex.value + delta + screens.length) % screens.length
  syncStage()
}

function undo() {
  if (scoreState.value.canUndo) stage?.score.undo()
}

watch(() => stage?.events['studio-view'], (next) => {
  if (isView(next)) view.value = next
})
watch(() => stage?.events['studio-screen'], (index) => {
  if (typeof index === 'number' && Number.isInteger(index) && index >= 0 && index < screens.length) {
    activeIndex.value = index
  }
})
watch(() => stage?.live.value, (live) => {
  if (live) syncStage()
})
watch(phoneIsLive, (live) => {
  if (live && fallback.value?.contains(document.activeElement)) homeButton.value?.focus({ preventScroll: true })
}, { flush: 'sync' })
</script>

<style scoped>
.studio-shell {
  color-scheme: dark;
}
.studio-dock {
  isolation: isolate;
  border: 1px solid rgb(151 196 194 / 0.14);
  border-radius: clamp(1.1rem, 3vw, 2rem);
  background: #0b121b;
  background-image:
    linear-gradient(rgb(122 158 173 / 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgb(122 158 173 / 0.055) 1px, transparent 1px);
  background-size: 28px 28px;
}
.studio-glow {
  background: radial-gradient(ellipse at 50% 55%, #254f52a8, #101b27b0 45%, transparent 75%);
}
.studio-phone {
  height: clamp(345px, 112vw, 510px);
  width: min(86%, 385px);
}
.studio-label {
  font-family: ui-monospace, monospace;
  font-size: .69rem;
  line-height: 1.4;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #b4c6ce;
}
.studio-launcher {
  container-type: inline-size;
  background: linear-gradient(140deg, #152939, #101b29 55%, #090f1a);
}
.studio-device-label {
  color: #a2b7c5;
  font-size: 4cqw;
  font-weight: 600;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}
.studio-icon-button {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 4cqw;
  text-align: left;
  padding: 4cqw;
  font-size: 4.5cqw;
  line-height: 1.2;
  font-weight: 650;
  min-width: 44px;
  min-height: 44px;
  border-radius: 5cqw;
  background: #202f41;
}
.studio-icon {
  display: grid;
  place-items: center;
  width: 14cqw;
  height: 14cqw;
  border-radius: 3.5cqw;
  background: #a0efd4;
  color: #0b2720;
  font-size: 8cqw;
  font-weight: 750;
}
.studio-icon--dinkboard {
  background: #d8ff82;
  color: #26320d;
}
.studio-icon-open {
  color: #a0efd4;
  font-size: 3.7cqw;
}
.studio-phone-home {
  position: absolute;
  bottom: 2%;
  left: 24%;
  width: 52%;
  min-height: 44px;
  border: 1px solid #a7bdce;
  border-radius: 2rem;
  background: #101a28;
  font-size: .78rem;
  font-weight: 600;
  color: #f4f6f3;
}
.studio-phone-home:hover {
  background: #243544;
}
.studio-control,
.studio-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  max-width: 100%;
  border-radius: .75rem;
  padding: .35rem .65rem;
  font-size: .875rem;
  line-height: 1.35;
}
.studio-link:hover,
.studio-control:hover {
  color: white;
  background: rgb(255 255 255 / 0.09);
}
.studio-control {
  border: 1px solid rgb(255 255 255 / 0.19);
  background: rgb(255 255 255 / 0.055);
}
.studio-control[aria-pressed=true] {
  border-color: #73d8b8;
  background: #183c37;
  color: #baf8e4;
}
.studio-control[aria-disabled=true] {
  opacity: .5;
}
.studio-icon-button:focus-visible,
.studio-control:focus-visible,
.studio-link:focus-visible,
:deep(button:focus-visible),
[tabindex="-1"]:focus-visible {
  outline: 2px solid #95edcf;
  outline-offset: 3px;
}
:deep(button[aria-pressed]) {
  min-height: 44px;
}
</style>
