# Telegram Echo Bot on Vercel

Serverless Telegram bot built with Next.js 14 for effortless deployment on Vercel.

## Features

- Webhook endpoint at `/api/telegram` that echoes user messages with a friendly preamble.
- Smart handling of `/start` and `/help` commands, plus non-text updates.
- Quick health check via `GET /api/telegram`.
- Minimal landing page with setup instructions.

## Prerequisites

- Node.js 18+
- A Telegram bot token from [@BotFather](https://t.me/BotFather)

## Local Development

```bash
npm install
npm run dev
```

Expose your dev server with a tunneling tool (e.g. `ngrok`) and set the webhook:

```bash
curl -X POST "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://<public-tunnel>/api/telegram"}'
```

## Environment Variables

Create `.env.local` and add:

```
TELEGRAM_BOT_TOKEN=xxxxxx:yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy
```

This token is required for both local development and production.

## Deployment

1. Push the project to a Git repository.
2. Create a Vercel project and set the `TELEGRAM_BOT_TOKEN` environment variable.
3. Deploy:
   ```bash
   vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-c0fabdba
   ```
4. Point the Telegram webhook to `https://agentic-c0fabdba.vercel.app/api/telegram`.

## Usage

Send any text to your bot. It will reply with:

- A greeting that includes the sender’s first name.
- A helpful pointer for `/start` and `/help`.
- A clean echo of the message text for everything else.

Other update types are acknowledged with HTTP 200 so Telegram does not retry unnecessarily.
