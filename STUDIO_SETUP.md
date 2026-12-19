# Palawan Collective Editorial Research Studio

The private workspace lives at `/studio`. It helps an editor research a destination or retreat and keeps generated material in a PostgreSQL review queue. A draft is **never published automatically**.

## 1. Protect the workspace

Generate a random access token:

```sh
openssl rand -hex 32
```

Add it to the server environment as `EDITORIAL_ADMIN_TOKEN`, then restart/redeploy the Next.js app. Do not use a `NEXT_PUBLIC_` prefix. The token entered at `/studio` is kept only in the current browser session and sent to the server as a bearer token.

## 2. Run a local model (no model API charge)

Install Ollama on the same computer that runs this Next.js server, then pull a chat model:

```sh
ollama pull qwen3:8b
```

Add these server variables:

```dotenv
EDITORIAL_ADMIN_TOKEN=<your-random-token>
LOCAL_LLM_BASE_URL=http://127.0.0.1:11434/v1
LOCAL_LLM_MODEL=qwen3:8b
LOCAL_LLM_API_KEY=ollama
```

Ollama's local server ignores the placeholder API key. LM Studio can use its local OpenAI-compatible server instead; set `LOCAL_LLM_BASE_URL`, `LOCAL_LLM_MODEL`, and `LOCAL_LLM_API_KEY` to match its configuration.

**Important:** `localhost` is the machine or container running Next.js. A deployed website cannot reach Ollama running on your personal laptop. For private local inference, run the site and Ollama together on your computer. Do not expose an unauthenticated Ollama port to the public internet.

A local model does not browse. Paste source excerpts and links into the studio; generated facts remain marked for human checking.

## 3. Use OpenRouter's free model router

Create an OpenRouter key and add it to the server environment:

```dotenv
EDITORIAL_ADMIN_TOKEN=<your-random-token>
OPENROUTER_API_KEY=<your-openrouter-key>
OPENROUTER_MODEL=openrouter/free
```

The studio calls `https://openrouter.ai/api/v1/chat/completions` with a server-side Bearer key. `openrouter/free` selects an available free model; you can instead set a specific model ID ending in `:free`. The API rejects non-free model IDs and does not send a paid fallback.

Free inference has changing availability and provider/account request limits. Live web search is optional. It is a separate OpenRouter server tool and can incur a search charge even when the language model itself is free. Check OpenRouter's current limits and pricing, and set a key spending limit before enabling web research. A local model and live web search cannot be combined by this studio.

## 4. Research and publish

1. Open `/studio` and unlock it with `EDITORIAL_ADMIN_TOKEN`.
2. Select one retreat or destination. Add a focused research question and any source URLs or excerpts.
3. Choose a local model or OpenRouter. For OpenRouter, optionally enable live web search.
4. Generate one draft, or run a sequential batch for all ten retreats or all nine destinations. A batch runs only while the studio page stays open and pauses between requests; completed drafts are saved as it goes.
5. Read every claim and open every citation. Confirm property-specific facilities directly with the resort. Treat historical or Indigenous community accounts with appropriate attribution and local context.
6. Add a reviewer note if needed, then choose **Publish reviewed notes**. Published notes appear in a separate cited “Field Notes · Human Reviewed” section on that retreat or destination page. The original page copy is not replaced.
7. Choose **Archive** to retain a rejected draft in the private audit trail without showing it publicly.

The workspace does not create bookings, contact properties, promise availability, or run a hidden autonomous process. To keep improving the collection, an editor deliberately starts another research run and reviews its sources.
