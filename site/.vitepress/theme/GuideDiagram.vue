<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import mermaid from 'mermaid'

const props = defineProps<{ graph: string; id: string }>()
const { lang, isDark, frontmatter } = useData()
const spanish = computed(() => !lang.value.startsWith('en'))
const image = ref<HTMLElement>()
const svg = ref('')
const expanded = ref(false)
const failed = ref(false)
const width = ref(0)
const viewport = ref<HTMLElement>()

onMounted(() => {
  watch([() => props.graph, isDark], async ([graph, dark], _, onCleanup) => {
    let active = true
    onCleanup(() => { active = false })
    failed.value = false
    try {
      mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : frontmatter.value.mermaidTheme || 'neutral' })
      const result = await mermaid.render(props.id, decodeURIComponent(graph))
      if (!active) return
      svg.value = result.svg
      await nextTick()
      width.value = image.value?.querySelector('svg')?.viewBox.baseVal.width || 0
    } catch {
      if (active) failed.value = true
    }
  }, { immediate: true })
})

async function toggleSize() {
  expanded.value = !expanded.value
  await nextTick()
  if (expanded.value) viewport.value?.focus({ preventScroll: true })
}
</script>

<template>
  <figure class="guide-diagram">
    <button v-if="width && !failed" type="button" :aria-expanded="expanded" @click="toggleSize">
      {{ expanded ? (spanish ? 'Ajustar al ancho' : 'Fit to width') : (spanish ? 'Ampliar diagrama' : 'Enlarge diagram') }}
    </button>
    <div ref="viewport" class="diagram-viewport" :tabindex="expanded ? 0 : undefined"
      role="region" :aria-label="spanish ? 'Diagrama' : 'Diagram'">
      <pre v-if="failed">{{ decodeURIComponent(graph) }}</pre>
      <div v-else ref="image" class="mermaid" :style="expanded ? { minWidth: width + 'px' } : undefined" v-html="svg" />
    </div>
  </figure>
</template>

<style scoped>
.guide-diagram { margin: 1.5rem 0; min-width: 0; }
.guide-diagram button { display: block; min-height: 44px; margin-inline-start: auto; color: var(--vp-c-brand-1); }
.diagram-viewport { overflow-x: auto; }
.guide-diagram :focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
</style>
