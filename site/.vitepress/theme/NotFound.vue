<script setup lang="ts">
// Página 404. La versión en inglés solo tiene las páginas principales: si alguien cambia a English
// en una página que no está traducida (o llega a /en/... de una que no existe), lo llevamos a la misma
// página en castellano en vez de mostrarle un error.
import { onMounted, ref } from 'vue'
import { useRouter, withBase } from 'vitepress'

const router = useRouter()
const spanishPath = ref<string | null>(null)

onMounted(() => {
  const path = window.location.pathname
  if (path === '/en' || path.startsWith('/en/')) {
    spanishPath.value = path.replace(/^\/en(?=\/|$)/, '') || '/'
    router.go(withBase(spanishPath.value + window.location.hash))
  }
})
</script>

<template>
  <div class="fde-not-found">
    <template v-if="spanishPath">
      <p class="code">ES</p>
      <h1>This page is only in Spanish for now</h1>
      <p>Taking you to the Spanish version…</p>
      <a :href="spanishPath">Go to the Spanish page</a>
    </template>
    <template v-else>
      <p class="code">404</p>
      <h1>No encontramos esta página</h1>
      <p>Puede que la hayamos movido o que el link tenga un error.</p>
      <a href="/">Volver al inicio</a>
    </template>
  </div>
</template>

<style scoped>
.fde-not-found {
  padding: 96px 24px;
  text-align: center;
}
.code {
  font-size: 56px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}
h1 {
  margin-top: 16px;
  font-size: 22px;
  font-weight: 600;
}
p {
  margin-top: 8px;
  color: var(--vp-c-text-2);
}
a {
  display: inline-block;
  margin-top: 24px;
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
</style>
