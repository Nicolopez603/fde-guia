<script setup lang="ts">
// Marca grande de la portada: «¿FDE?» a la derecha del título, como sello de la guía.
// En la versión en inglés va sin el signo de apertura («FDE?»), que no se usa en inglés.
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isSpanish = computed(() => !lang.value.startsWith('en'))
</script>

<template>
  <div class="fde-mark" aria-hidden="true">
    <div class="glow" />
    <div class="grid" />
    <p class="word">
      <span v-if="isSpanish" class="sign">¿</span><span class="letters">FDE</span><span class="sign">?</span>
    </p>
  </div>
</template>

<style scoped>
.fde-mark {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 240px;
  height: 200px;
}

/* Halo índigo detrás de la palabra. */
.glow {
  position: absolute;
  inset: 12%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.45) 0%, rgba(99, 102, 241, 0) 70%);
  filter: blur(24px);
}

/* Cuadrícula fina, como papel de pizarrón, que se desvanece hacia los bordes. */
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
  margin: 0;
  font-size: 76px;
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

.sign {
  color: var(--vp-c-brand-2);
}

@media (min-width: 640px) {
  .fde-mark {
    width: 392px;
    height: 392px;
  }
  .word {
    font-size: 128px;
  }
}

@media (min-width: 960px) {
  .fde-mark {
    width: 440px;
    height: 440px;
  }
  .word {
    font-size: 148px;
  }
}
</style>
