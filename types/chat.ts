export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  createdAt: number
}

export interface Conversation {
  id: string
  title: string
  messages: ChatMessage[]
}

/** Contract for any chat backend. Implement this to replace the mock. */
export interface ChatService {
  sendMessage(conversationId: string, prompt: string): Promise<string>
}
