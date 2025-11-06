import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <div className="card">
        <h1>Telegram Echo Bot</h1>
        <p>
          Deploy this project to Vercel and point your Telegram webhook to the provided API
          endpoint to get a conversational echo bot up and running in minutes.
        </p>
        <p>
          Use the <code>POST /api/telegram</code> endpoint as your webhook target. The bot
          will respond to incoming messages with a friendly acknowledgement and repeat the
          received text.
        </p>
        <h2>Quick Start</h2>
        <ol>
          <li>
            Create a bot token with{" "}
            <Link href="https://t.me/BotFather" target="_blank" rel="noreferrer">
              BotFather
            </Link>{" "}
            and set the environment variable <code>TELEGRAM_BOT_TOKEN</code>.
          </li>
          <li>
            Deploy this project to Vercel and set your Telegram webhook to{" "}
            <code>https://&#123;your-domain&#125;/api/telegram</code>.
          </li>
          <li>
            Send your bot any message and it will respond with a tailored echo reply.
          </li>
        </ol>
        <p>
          You can resend failed updates via{" "}
          <Link href="https://core.telegram.org/bots/api#setwebhook" target="_blank" rel="noreferrer">
            Telegram&apos;s setWebhook
          </Link>{" "}
          once the deployment is live.
        </p>
      </div>
    </main>
  );
}
