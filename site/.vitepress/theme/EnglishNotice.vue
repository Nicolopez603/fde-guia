<script setup lang="ts">
// Aviso en inglés arriba de las páginas que todavía están solo en castellano,
// para quien lee el sitio en inglés. Se calcula en el navegador (no en el build)
// porque depende del idioma de cada visitante.
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { hasEnglishVersion, isEnglishPath, prefersEnglish } from './language'

const route = useRoute()
const show = ref(false)

function update() {
  const path = route.path
  show.value = !isEnglishPath(path) && !hasEnglishVersion(path) && prefersEnglish()
}

onMounted(update)
watch(() => route.path, update)
</script>

<template>
  <div v-if="show" class="fde-en-notice" lang="en">
    <p class="title">This page is only in Spanish for now</p>
    <p>
      We're working on translating the whole guide into English. In the meantime, your browser can
      translate this page, or you can go back to the <a href="/en/">English home</a>.
    </p>
  </div>
</template>

<style scoped>
.fde-en-notice {
  margin: 0 0 24px;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-brand-soft);
  border-left: 4px solid var(--vp-c-brand-2);
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}
.title {
  margin: 0 0 4px;
  font-weight: 600;
}
p { margin: 0; }
a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
