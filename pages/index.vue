<script setup lang="ts">
import { Menu } from '@lucide/vue'

const { activeConversation, activeId, isTyping, sendMessage } = useChat()
const sidebarOpen = ref(false)
</script>

<template>
  <div class="flex h-dvh overflow-hidden">
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <main class="flex min-w-0 flex-1 flex-col">
      <header class="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
        <button class="md:hidden" aria-label="Open sidebar" @click="sidebarOpen = true">
          <Menu class="h-5 w-5" />
        </button>
        <h2 class="truncate text-sm font-medium">{{ activeConversation?.title ?? 'New Chat' }}</h2>
      </header>

      <section class="flex-1 overflow-y-auto">
        <MessageList
          v-if="activeConversation"
          :key="activeConversation.id"
          :messages="activeConversation.messages"
          :typing="isTyping"
        />
        <WelcomeScreen v-else @select="sendMessage" />
      </section>

      <ChatInput :key="activeId ?? 'new'" :disabled="isTyping" @send="sendMessage" />
    </main>
  </div>
</template>
