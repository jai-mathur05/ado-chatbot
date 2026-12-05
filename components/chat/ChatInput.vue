<script setup lang="ts">
import { SendHorizontal } from '@lucide/vue'

const props = defineProps<{ disabled: boolean }>()
const emit = defineEmits<{ send: [text: string] }>()

const text = ref('')

function submit() {
  if (props.disabled || !text.value.trim()) return
  emit('send', text.value)
  text.value = ''
}

function onKeydown(event: KeyboardEvent) {
  // Shift+Enter inserts a new line; isComposing protects IME input.
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return
  event.preventDefault()
  submit()
}
</script>

<template>
  <form class="mx-auto w-full max-w-3xl px-4 pb-4" @submit.prevent="submit">
    <div class="flex items-end gap-2 rounded-2xl border border-slate-300 p-2 focus-within:border-cobalt-600">
      <textarea
        v-model="text"
        rows="2"
        class="max-h-40 flex-1 resize-none bg-transparent px-2 py-1 text-sm outline-none"
        placeholder="Ask about your Azure DevOps boards..."
        aria-label="Message"
        @keydown="onKeydown"
      />
      <button
        type="submit"
        class="rounded-xl bg-cobalt-600 p-2 text-white hover:bg-cobalt-700 disabled:opacity-40"
        :disabled="disabled || !text.trim()"
        aria-label="Send message"
      >
        <SendHorizontal class="h-5 w-5" />
      </button>
    </div>
    <p class="mt-2 text-center text-xs text-slate-400">Demo mode: responses use mock data.</p>
  </form>
</template>
