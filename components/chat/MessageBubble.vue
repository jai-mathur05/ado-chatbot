<script setup lang="ts">
import type { ChatMessage } from '~/types/chat'

defineProps<{ message: ChatMessage }>()
</script>

<template>
  <div class="flex" :class="message.role === 'user' ? 'justify-end' : 'justify-start'">
    <div
      class="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed"
      :class="message.role === 'user' ? 'bg-cobalt-600 text-white' : 'bg-slate-100'"
    >{{ message.content }}</div>
  </div>
</template>
