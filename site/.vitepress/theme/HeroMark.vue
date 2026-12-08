<script setup lang="ts">
// Marca grande de la portada, a la derecha del título. Variantes de prueba: ?marca=1..5
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isSpanish = computed(() => !lang.value.startsWith('en'))
const variant = ref(1)
onMounted(() => {
  const v = Number(new URLSearchParams(window.location.search).get('marca'))
  if (v >= 1 && v <= 5) variant.value = v
})
</script>

<template>
  <div class="fde-mark" :class="`v${variant}`" aria-hidden="true">
    <!-- 1. Palabra con halo y cuadrícula -->
    <template v-if="variant === 1">
      <div class="glow" />
      <div class="grid" />
      <p class="word">
        <span v-if="isSpanish" class="sign">¿</span><span class="letters">FDE</span><span class="sign">?</span>
      </p>
    </template>

    <!-- 2. Ventana de terminal -->
    <div v-else-if="variant === 2" class="term">
      <div class="bar"><i /><i /><i /></div>
      <div class="body">
        <p class="cmd"><span class="prompt">$</span> fde --{{ isSpanish ? 'explicar' : 'explain' }}</p>
        <p class="big"><span v-if="isSpanish" class="sign">¿</span>FDE<span class="sign">?</span><span class="cursor" /></p>
        <p class="out">→ {{ isSpanish ? 'ingeniero + cliente + producción' : 'engineer + customer + production' }}</p>
      </div>
    </div>

    <!-- 3. Signos gigantes de fondo y la sigla al frente -->
    <div v-else-if="variant === 3" class="ghost">
      <span v-if="isSpanish" class="g g1">¿</span><span class="g g2">?</span>
      <p class="solid">FDE</p>
      <p class="caption">Forward Deployed Engineer</p>
    </div>

    <!-- 4. Sello como el logo, con órbitas -->
    <div v-else-if="variant === 4" class="badge-wrap">
      <div class="orbit o1" />
      <div class="orbit o2" />
      <div class="badge"><span v-if="isSpanish" class="sign">¿</span>FDE<span class="sign">?</span></div>
    </div>

    <!-- 5. Mini diagrama: cliente, FDE y producto -->
    <div v-else class="flow">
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
}
@media (min-width: 640px) {
  .fde-mark { --mark-size: 128px; }
}
@media (min-width: 960px) {
  .fde-mark { --mark-size: 148px; }
}
p { margin: 0; }
.sign { color: var(--vp-c-brand-2); }

/* 1 */
.glow {
  position: absolute;
  inset: 12%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.45) 0%, rgba(99, 102, 241, 0) 70%);
  filter: blur(24px);
}
.grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--vp-c-divider) 1px, transparent 1px),
    linear-gradient(90deg, var(--vp-c-divider) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: radial-gradient(circle, #000 30%, transparent 72%);
  -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 72%);
  opacity: 0.7;
}
.word {
  position: relative;
  font-size: var(--mark-size);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
  white-space: nowrap;
}
.letters {
  background: linear-gradient(135deg, var(--vp-c-text-1) 20%, var(--vp-c-brand-1) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* 2 */
.term {
  width: 88%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-alt);
  box-shadow: 0 24px 64px -24px rgba(79, 70, 229, 0.55);
  overflow: hidden;
  font-family: var(--vp-font-family-mono);
}
.bar { display: flex; gap: 6px; padding: 12px 14px; border-bottom: 1px solid var(--vp-c-divider); }
.bar i { width: 10px; height: 10px; border-radius: 50%; background: var(--vp-c-text-3); opacity: 0.5; }
.body { padding: 20px 22px 24px; }
.cmd { font-size: 14px; color: var(--vp-c-text-2); }
.prompt { color: var(--vp-c-brand-2); margin-right: 6px; }
.big {
  margin: 10px 0;
  font-family: var(--vp-font-family-base);
  font-size: calc(var(--mark-size) * 0.72);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1.05;
  color: var(--vp-c-text-1);
}
.cursor {
  display: inline-block;
  width: 0.08em;
  height: 0.8em;
  margin-left: 0.06em;
  background: var(--vp-c-brand-2);
  vertical-align: -0.05em;
  animation: blink 1.1s steps(2) infinite;
}
@keyframes blink { 50% { opacity: 0; } }
.out { font-size: 13px; color: var(--vp-c-brand-1); }

/* 3 */
.ghost { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.g { position: absolute; font-size: calc(var(--mark-size) * 2.4); font-weight: 800; line-height: 1; color: var(--vp-c-brand-soft); }
.g1 { left: 2%; top: 22%; }
.g2 { right: 2%; top: 4%; }
.dark .g { color: rgba(129, 140, 248, 0.18); }
.solid { position: relative; font-size: var(--mark-size); font-weight: 800; letter-spacing: -0.05em; line-height: 1; color: var(--vp-c-text-1); }
.caption { position: relative; margin-top: 12px; font-family: var(--vp-font-family-mono); font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--vp-c-brand-1); }

/* 4 */
.badge-wrap { position: relative; width: 80%; aspect-ratio: 1; display: flex; align-items: center; justify-content: center; }
.orbit { position: absolute; border: 1px dashed var(--vp-c-brand-2); border-radius: 50%; opacity: 0.45; }
.o1 { inset: 0; }
.o2 { inset: 14%; border-style: solid; opacity: 0.25; }
.badge {
  padding: 0.28em 0.36em;
  border-radius: 0.3em;
  background: linear-gradient(140deg, #6366f1, #4338ca);
  color: #fff;
  font-size: calc(var(--mark-size) * 0.62);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
  transform: rotate(-6deg);
  box-shadow: 0 20px 48px -16px rgba(79, 70, 229, 0.7);
}
.badge .sign { color: #c7d2fe; }

/* 5 */
.flow { position: relative; width: 92%; aspect-ratio: 4 / 3; }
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
  box-shadow: 0 0 0 8px var(--vp-c-brand-soft);
}
</style>
