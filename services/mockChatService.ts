import type { ChatService } from '~/types/chat'

const REPLIES: { match: RegExp; reply: string }[] = [
  {
    match: /bug/i,
    reply: 'There are 3 open bugs:\n\n#1042 Login page times out (Priya Sharma, Active)\n#1057 Export drops last row (Arjun Mehta, New)\n#1063 Chart legend overlaps (Sara Khan, Active)',
  },
  {
    match: /sprint|progress/i,
    reply: 'Sprint 24 is 62% complete: 31 of 50 story points are done, with 4 days remaining.',
  },
  {
    match: /overdue/i,
    reply: 'There are 2 overdue work items:\n\n#998 Update API docs (Rahul Nair, 3 days late)\n#1011 Fix audit log filter (Priya Sharma, 1 day late)',
  },
  {
    match: /who|most tasks|workload/i,
    reply: 'Priya Sharma has the most active tasks (7), followed by Arjun Mehta (5) and Sara Khan (4).',
  },
]

const FALLBACK = 'This is a demo with sample data. Try asking about open bugs, sprint progress, overdue items or team workload.'

export const mockChatService: ChatService = {
  async sendMessage(_conversationId, prompt) {
    await new Promise((resolve) => setTimeout(resolve, 900))
    return REPLIES.find(({ match }) => match.test(prompt))?.reply ?? FALLBACK
  },
}
