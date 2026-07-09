/**
 * CF Pages Functions — CORS 代理
 * 转发前端请求到 LLM API，解决浏览器跨域限制
 *
 * 环境变量（在 CF Dashboard > Pages > Settings > Environment variables 设置）:
 *   LLM_API_KEY   — 必填，API Key
 *   LLM_BASE_URL  — 可选，默认智谱 API
 */

const DEFAULT_BASE_URL = 'https://open.bigmodel.cn/api/paas/v4'

function corsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  }
}

export async function onRequestPost(context: any): Promise<Response> {
  const { request, env } = context
  const origin = request.headers.get('Origin') || '*'
  const baseUrl = (env.LLM_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, '')
  const apiKey = env.LLM_API_KEY

  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'LLM_API_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
    })
  }

  const body = await request.text()

  const resp = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body,
  })

  return new Response(resp.body, {
    status: resp.status,
    headers: {
      'Content-Type': resp.headers.get('Content-Type') || 'text/event-stream',
      'Cache-Control': 'no-cache',
      ...corsHeaders(origin),
    },
  })
}

export async function onRequestOptions(context: any): Promise<Response> {
  const origin = context.request.headers.get('Origin') || '*'
  return new Response(null, {
    status: 204,
    headers: corsHeaders(origin),
  })
}
