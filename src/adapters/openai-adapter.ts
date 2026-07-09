/**
 * OpenAI-compatible 适配器
 *
 * 用于对接 CF Pages Functions 代理，代理会转发请求到智谱等 OpenAI 兼容 API。
 * 负责：
 *   1. 把 widget 的 ChatRequest 转成 OpenAI 格式
 *   2. 把 OpenAI SSE 流转成 widget 能解析的格式
 */
import type { ChatApiAdapter, ChatRequest, ChatResponse } from '@agentx/ai-chat-widget'

interface OpenAIAdapterOptions {
  /** 代理地址，如 '/api/v1/chat' 或完整 URL */
  baseUrl?: string
  /** 模型名称 */
  model?: string
}

export function createOpenAIAdapter(options: OpenAIAdapterOptions = {}): ChatApiAdapter {
  const { baseUrl = '/api/v1/chat', model = 'glm-4.1v-thinking-flash' } = options

  const headers = { 'Content-Type': 'application/json' }
  const encoder = new TextEncoder()

  function buildBody(req: ChatRequest, stream: boolean) {
    return JSON.stringify({
      model,
      messages: [{ role: 'user', content: req.message }],
      stream,
    })
  }

  return {
    async sendMessage(req: ChatRequest): Promise<ChatResponse> {
      const resp = await fetch(baseUrl, {
        method: 'POST',
        headers,
        body: buildBody(req, false),
      })
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      const data = await resp.json()
      return {
        sessionId: req.sessionId || '',
        message: data.choices?.[0]?.message?.content || data.message || '',
        timestamp: Date.now(),
      }
    },

    async sendMessageStream(req: ChatRequest): Promise<Response> {
      const resp = await fetch(baseUrl, {
        method: 'POST',
        headers,
        body: buildBody(req, true),
      })
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)

      // OpenAI SSE → widget 格式转换
      // OpenAI: data: {"choices":[{"delta":{"content":"字"}}]}
      // Widget:  {"delta":"字"} / {"done":true}
      const reader = resp.body!.getReader()
      const decoder = new TextDecoder()

      const transformed = new ReadableStream({
        async pull(controller) {
          let buffer = ''
          while (true) {
            const { done, value } = await reader.read()
            if (done) {
              controller.enqueue(encoder.encode('{"done":true}\n'))
              controller.close()
              return
            }
            buffer += decoder.decode(value, { stream: true })
            const lines = buffer.split('\n')
            buffer = lines.pop() || ''
            for (const line of lines) {
              const trimmed = line.trim()
              if (!trimmed || !trimmed.startsWith('data: ')) continue
              const payload = trimmed.slice(6)
              if (payload === '[DONE]') continue
              try {
                const parsed = JSON.parse(payload)
                const content = parsed.choices?.[0]?.delta?.content
                if (content) {
                  controller.enqueue(encoder.encode(JSON.stringify({ delta: content }) + '\n'))
                }
              } catch {
                // skip malformed lines
              }
            }
          }
        },
      })

      return new Response(transformed, {
        headers: { 'Content-Type': 'text/event-stream' },
      })
    },
  }
}
