<script setup lang="ts">
// Marca de la portada, a la derecha del título: un mini diagrama
// con el FDE en el medio entre el cliente y el producto, y abajo el resultado.
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isSpanish = computed(() => !lang.value.startsWith('en'))
</script>

<template>
  <div class="fde-mark" aria-hidden="true">
    <div class="flow">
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
.sign { color: var(--vp-c-brand-2); }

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
