<script setup lang="ts">
// Marca de la portada, a la derecha del título: un mini diagrama
// con el FDE en el medio entre el cliente y el producto, y abajo el resultado.
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

const paused = ref(false)
const { lang } = useData()
const isSpanish = computed(() => !lang.value.startsWith('en'))

const prompts = computed(() => isSpanish.value ? [
  ['¿Qué problema tiene el cliente?', 'discovery'],
  ['Diseñá un agente de soporte', 'system design'],
  ['¿Cómo medirías los errores?', 'evals'],
  ['Diagnosticá la falla', 'debugging'],
  ['Explicá el costo al cliente', 'case study'],
  ['Contá qué cambió en producción', 'STAR']
] : [
  ['What problem does the customer have?', 'discovery'],
  ['Design a support agent', 'system design'],
  ['How would you measure errors?', 'evals'],
  ['Diagnose the failure', 'debugging'],
  ['Explain the cost to the customer', 'case study'],
  ['What changed in production?', 'STAR']
])
</script>

<template>
  <div class="fde-mark">
    <div class="practice-lines" aria-hidden="true">
      <div class="practice-track" :class="{ paused }">
        <div v-for="copy in 2" :key="copy" class="practice-group">
          <div v-for="[question, topic] in prompts" :key="topic">
            <span>{{ question }}</span><b> → {{ topic }}</b>
          </div>
        </div>
      </div>
    </div>
    <button class="motion-control" type="button" :aria-pressed="paused"
      :aria-label="isSpanish ? 'Pausar el fondo animado' : 'Pause animated background'"
      @click="paused = !paused">
      <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
        <path v-if="paused" d="M4 2.5v11l9-5.5z" />
        <path v-else d="M4 3h3v10H4zm5 0h3v10H9z" />
      </svg>
    </button>
    <div class="flow" aria-hidden="true">
      <svg viewBox="0 0 400 300" class="lines">
        <path d="M 80 70 C 160 70, 160 150, 200 150" />
        <path d="M 320 70 C 240 70, 240 150, 200 150" />
        <path d="M 200 150 L 200 250" class="dash" />
      </svg>
      <span class="node n1">{{ isSpanish ? 'Cliente' : 'Customer' }}</span>
      <span class="node n2">{{ isSpanish ? 'Producto' : 'Product' }}</span>
      <span class="node n3">{{ isSpanish ? 'En producción' : 'In production' }}</span>
      <span class="center"><span v-if="isSpanish" class="sign">¿</span>FDE<span class="sign">?</span></span>
    </div>
  </div>
</template>

<style scoped>
.fde-mark {
  /* Ocupa la caja que VitePress reserva para la imagen de portada, centrada como su imagen. */
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  --mark-size: 76px;
  transform: translateX(-8px);
  isolation: isolate;
  pointer-events: none;
  user-select: none;
}
@media (min-width: 640px) {
  .fde-mark { --mark-size: 128px; }
}
@media (min-width: 960px) {
  .fde-mark { --mark-size: 148px; transform: translateX(clamp(-40px, -2.5vw, -24px)); }
}
.sign { color: var(--vp-c-brand-2); }

.flow { position: relative; width: 72%; max-width: 380px; aspect-ratio: 4 / 3; }
.lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.lines path { fill: none; stroke: var(--vp-c-brand-2); stroke-width: 2; opacity: 0.7; }
.lines .dash { stroke-dasharray: 6 6; }
.node {
  position: absolute;
  transform: translate(-50%, -50%);
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}
.n1 { left: 20%; top: 23%; }
.n2 { left: 80%; top: 23%; }
.n3 { left: 50%; top: 83%; }
.center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 0.18em 0.3em;
  border: 2px solid var(--vp-c-brand-2);
  border-radius: 0.28em;
  background: var(--vp-c-bg);
  font-size: calc(var(--mark-size) * 0.46);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--vp-c-text-1);

}

.practice-lines {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: var(--vp-c-text-2);
  font: 12px/1.5 var(--vp-font-family-mono);
  white-space: nowrap;
  text-align: right;
  opacity: .53;
  mask-image: radial-gradient(ellipse at center, black 38%, transparent 84%);
}
.practice-track { height: 200%; animation: fde-scroll 24s linear infinite; }
.practice-track.paused { animation-play-state: paused; }
.practice-group { height: 50%; display: flex; flex-direction: column; justify-content: space-around; }
@keyframes fde-scroll { to { transform: translateY(-50%); } }
.motion-control {
  position: absolute; right: 0; bottom: 0; z-index: 1;
  display: grid; place-items: center; width: 44px; height: 44px;
  color: var(--vp-c-text-2); pointer-events: auto; cursor: pointer;
}
.motion-control:focus-visible { outline: 2px solid currentColor; }
@media (prefers-reduced-motion: reduce), (forced-colors: active) {
  .practice-track { animation: none; }
  .motion-control { display: none; }
}
.practice-group > div:nth-child(odd) { padding-right: 8%; }
.practice-lines b { color: var(--vp-c-brand-1); font-weight: 500; }
@media (min-width: 960px) {
  .practice-lines { inset: 0 -5%; font-size: clamp(13px, 1.15vw, 17px); }
}
@media (max-width: 639px) {
  .practice-group > div:nth-child(3n) { display: none; }
}
@media (forced-colors: active) {
  .practice-lines { display: none; }
}
</style>
