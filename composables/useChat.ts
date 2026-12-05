import { mockChatService } from '~/services/mockChatService'
import type { ChatMessage, ChatService, Conversation, MessageRole } from '~/types/chat'

// Swap this for an API-backed ChatService when a backend exists.
const chatService: ChatService = mockChatService

const createId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

const createMessage = (role: MessageRole, content: string): ChatMessage => ({
  id: createId(),
  role,
  content,
  createdAt: Date.now(),
})

export function useChat() {
  const conversations = useState<Conversation[]>('conversations', () => [])
  const activeId = useState<string | null>('activeId', () => null)
  // Tracked per conversation, so switching chats does not move the typing indicator.
  const pendingIds = useState<string[]>('pendingIds', () => [])

  const activeConversation = computed(
    () => conversations.value.find((c) => c.id === activeId.value) ?? null,
  )
  const isTyping = computed(
    () => activeId.value !== null && pendingIds.value.includes(activeId.value),
  )

  function newChat() {
    activeId.value = null
  }

  function selectConversation(id: string) {
    activeId.value = id
  }

  async function sendMessage(text: string) {
    const prompt = text.trim()
    if (!prompt || isTyping.value) return

    // A conversation is only created once its first message is sent.
    if (!activeConversation.value) {
      const id = createId()
      conversations.value.unshift({ id, title: prompt.slice(0, 40), messages: [] })
      activeId.value = id
    }

    const conversation = activeConversation.value!
    const { id } = conversation
    conversation.messages.push(createMessage('user', prompt))
    pendingIds.value.push(id)

    try {
      const reply = await chatService.sendMessage(id, prompt)
      conversation.messages.push(createMessage('assistant', reply))
    } catch {
      conversation.messages.push(createMessage('assistant', 'Something went wrong. Please try again.'))
    } finally {
      pendingIds.value = pendingIds.value.filter((pending) => pending !== id)
    }
  }

  return {
    conversations,
    activeId,
    activeConversation,
    isTyping,
    newChat,
    selectConversation,
    sendMessage,
  }
}
