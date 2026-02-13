import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'
import { CHATBOT_SYSTEM_PROMPT } from '@/lib/ai-chatbot-config'

export const runtime = 'edge'

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: anthropic('claude-sonnet-4-5-20250929'),
    system: CHATBOT_SYSTEM_PROMPT,
    messages,
  })

  return result.toTextStreamResponse()
}
