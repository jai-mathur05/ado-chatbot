<script setup lang="ts">
import { Bot, MessageSquare, Plus, X } from '@lucide/vue'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const { conversations, activeId, newChat, selectConversation } = useChat()

function startNew() {
  newChat()
  emit('close')
}

function openConversation(id: string) {
  selectConversation(id)
  emit('close')
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-10 bg-slate-900/40 md:hidden" @click="emit('close')" />

  <aside
    class="fixed inset-y-0 left-0 z-20 flex w-64 flex-col bg-cobalt-600 text-white transition-all md:visible md:static md:translate-x-0"
    :class="open ? 'visible translate-x-0' : 'invisible -translate-x-full'"
  >
    <div class="flex items-center gap-2 p-4">
      <Bot class="h-6 w-6" />
      <span class="font-semibold">ADO AI Assistant</span>
      <button class="ml-auto md:hidden" aria-label="Close sidebar" @click="emit('close')">
        <X class="h-5 w-5" />
      </button>
    </div>

    <button
      class="mx-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-cobalt-600 hover:bg-cobalt-50"
      @click="startNew"
    >
      <Plus class="h-4 w-4" /> New Chat
    </button>

    <nav class="mt-4 flex-1 space-y-1 overflow-y-auto px-3 pb-3" aria-label="Previous conversations">
      <p v-if="!conversations.length" class="px-1 text-sm text-cobalt-100">No conversations yet</p>
      <button
        v-for="conversation in conversations"
        :key="conversation.id"
        class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10"
        :class="{ 'bg-white/20': conversation.id === activeId }"
        @click="openConversation(conversation.id)"
      >
        <MessageSquare class="h-4 w-4 shrink-0" />
        <span class="truncate">{{ conversation.title }}</span>
      </button>
    </nav>
  </aside>
</template>
