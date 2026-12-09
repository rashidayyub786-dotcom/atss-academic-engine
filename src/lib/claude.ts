/**
 * Claude API client. Claude is the only AI provider for this project.
 * The API key is stored only on this computer and sent only to api.anthropic.com.
 */
export const DEFAULT_MODEL = 'claude-sonnet-5-5'

export async function generateWithClaude(opts: {
  apiKey: string; model?: string; system: string; prompt: string; maxTokens?: number
  fetchImpl?: typeof fetch
}): Promise<string> {
  if (!opts.apiKey) throw new Error('Add your Claude API key in Settings first.')
  const res = await (opts.fetchImpl ?? fetch)('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': opts.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: opts.model || DEFAULT_MODEL,
      max_tokens: opts.maxTokens ?? 8000,
      system: opts.system,
      messages: [{ role: 'user', content: opts.prompt }],
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = data?.error?.message ?? `HTTP ${res.status}`
    if (res.status === 401) throw new Error('The Claude API key is not valid. Check it in Settings.')
    throw new Error(`Claude could not generate this: ${msg}`)
  }
  const text = (data.content ?? []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('\n').trim()
  if (!text) throw new Error('Claude returned an empty answer. Please try again.')
  return text
}
