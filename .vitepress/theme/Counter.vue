<script setup lang="ts">
import { useUI } from './interface'
import { ref } from 'vue'
import { useEventListener, useMounted, useStorage } from '@vueuse/core'

const ui = useUI()
const count = useStorage('zenbyte:counter', 0, undefined, {
  initOnMounted: true,
  serializer: {
    read: raw => /^\d{1,4}$/.test(raw) ? Number(raw) : 0,
    write: value => String(value),
  },
})
// The static preview is visible before Vue attaches handlers and restores the count.
const ready = useMounted()
const confirming = ref(false)

function change(by: number) {
  confirming.value = false
  count.value = Math.min(9999, Math.max(0, count.value + by))
}

useEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented ||
      event.isComposing || document.querySelector('.VPLocalSearchBox, [role=dialog], dialog[open]') ||
      (event.target instanceof HTMLElement && (event.target.isContentEditable ||
        event.target.closest('input, select, textarea, audio, video, [role=textbox]')))) return

  if (['ArrowLeft', 'BracketLeft', 'NumpadSubtract', 'Minus'].includes(event.code)) change(-1)
  else if (['ArrowRight', 'BracketRight', 'NumpadAdd'].includes(event.code)) change(1)
  else return
  event.preventDefault()
})
</script>

<template>
  <div class="counter" :lang="ui.lang" :aria-busy="!ready">
    <output :aria-label="ui.currentCount">{{ ready ? String(count).padStart(4, '0') : '----' }}</output>
    <div class="steps">
      <button type="button" :aria-label="ui.less" :disabled="!ready || count <= 0" @click="change(-1)">−</button>
      <button type="button" :aria-label="ui.more" :disabled="!ready || count >= 9999" @click="change(1)">+</button>
    </div>
    <template v-if="confirming">
      <button type="button" @click="change(-count)">{{ ui.confirmReset }}</button>
      <button type="button" @click="confirming = false">{{ ui.cancel }}</button>
    </template>
    <button v-else type="button" :disabled="!count" @click="confirming = true">{{ ui.reset }}</button>
    <p>{{ ui.counterHelp }}</p>
  </div>
</template>

<style scoped>
.counter { margin-top: 30px; text-align: center; }
output { display: block; padding: 32px 8px; border-radius: 10px; background: var(--fill); color: var(--key); font: 550 clamp(56px, 14vw, 96px)/1.25 var(--sans); letter-spacing: .06em; font-variant-numeric: tabular-nums; }
.steps { display: flex; justify-content: center; margin: 14px 0; }
button { padding: 10px 20px; margin: 6px; border-radius: 8px; color: var(--vp-c-text-1); background: var(--vp-c-default-soft); touch-action: manipulation; }
.steps button { width: 72px; height: 72px; border-radius: 50%; border: 1px solid var(--key); padding: 0; font: 400 40px/1 var(--sans); background: transparent; color: var(--key); }
.steps button + button { background: var(--key); color: var(--bg); }
button:disabled { opacity: .55; cursor: default; }
p { color: var(--soft); font: 14px/1.8 var(--sans); }
</style>
