<script setup lang="ts">
import { Bot } from '@lucide/vue'

const emit = defineEmits<{ select: [prompt: string] }>()

const prompts = [
  'Show me all open bugs.',
  'Check current sprint progress.',
  'Show overdue work items.',
  'Who is working on the most tasks?',
]
</script>

<template>
  <div class="flex min-h-full flex-col items-center justify-center px-4 py-8 text-center">
    <div class="mb-4 rounded-2xl bg-cobalt-50 p-3 text-cobalt-600">
      <Bot class="h-8 w-8" />
    </div>
    <h1 class="text-2xl font-semibold">How can I help you with Azure DevOps?</h1>
    <div class="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      <button
        v-for="prompt in prompts"
        :key="prompt"
        class="rounded-xl border border-slate-200 p-4 text-left text-sm hover:border-cobalt-600 hover:bg-cobalt-50"
        @click="emit('select', prompt)"
      >
        {{ prompt }}
      </button>
    </div>
  </div>
</template>
