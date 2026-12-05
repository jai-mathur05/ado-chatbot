<script setup lang="ts">
import type { ChatMessage } from '~/types/chat'

const props = defineProps<{ messages: ChatMessage[]; typing: boolean }>()

const end = ref<HTMLElement | null>(null)

const scrollToEnd = () => end.value?.scrollIntoView({ block: 'end' })

onMounted(scrollToEnd)
watch(() => [props.messages.at(-1)?.id, props.typing], scrollToEnd, { flush: 'post' })
</script>

<template>
  <div class="mx-auto w-full max-w-3xl space-y-4 px-4 py-6">
    <MessageBubble v-for="message in messages" :key="message.id" :message="message" />
    <TypingIndicator v-if="typing" />
    <div ref="end" />
  </div>
</template>
