import { NextRequest, NextResponse } from "next/server";

const TELEGRAM_API_BASE = "https://api.telegram.org";

async function dispatchTelegramMessage(token: string, payload: Record<string, unknown>) {
  const response = await fetch(`${TELEGRAM_API_BASE}/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Telegram sendMessage failed:", response.status, errorText);
  }
}

export async function POST(request: NextRequest) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!botToken) {
    return NextResponse.json({ error: "Bot token not configured" }, { status: 500 });
  }

  let update: any;

  try {
    update = await request.json();
  } catch (error) {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const message = update?.message;

  if (!message || !message.chat?.id) {
    return NextResponse.json({ ok: true });
  }

  const chatId = message.chat.id as number;
  const incomingText = (message.text as string | undefined)?.trim();
  const senderName = message.from?.first_name ?? "there";

  let replyText = `Hey ${senderName}! `;

  if (!incomingText) {
    replyText += "Send me some text and I will echo it back to you.";
  } else if (incomingText.startsWith("/start")) {
    replyText += "I am ready to echo any message you send. Just say something!";
  } else if (incomingText.startsWith("/help")) {
    replyText += "I repeat whatever you type. Try sending a fun fact or greeting.";
  } else {
    replyText += `You said: ${incomingText}`;
  }

  await dispatchTelegramMessage(botToken, {
    chat_id: chatId,
    text: replyText,
    reply_to_message_id: message.message_id
  });

  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ status: "online" });
}
