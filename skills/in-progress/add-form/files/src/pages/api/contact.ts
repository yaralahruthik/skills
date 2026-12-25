import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

export const prerender = false;

const LIMITS = { name: 100, email: 200, message: 5000 };

type Result = "sent" | "invalid" | "blocked" | "failed";
const STATUS: Record<Result, number> = { sent: 200, invalid: 400, blocked: 403, failed: 502 };

export const POST: APIRoute = async ({ request }) => {
  // Browsers that run the page's script ask for JSON. The rest get a page back.
  const wantsJson = request.headers.get("Accept")?.includes("application/json") ?? false;
  const reply = (result: Result) =>
    wantsJson
      ? Response.json({ result }, { status: STATUS[result] })
      : new Response(null, { status: 303, headers: { Location: `/form-result/${result}/` } });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply("invalid");
  }
  const read = (field: string) => {
    const value = form.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  // The honeypot: people can't see this field, so only a bot fills it in.
  // Saying "sent" keeps the bot from trying another way.
  if (read("company_website")) return reply("sent");

  // A line break in the name could otherwise reach the email's subject.
  const name = read("name").replace(/\s+/g, " ");
  const email = read("email");
  const message = read("message");
  if (
    !name || name.length > LIMITS.name ||
    !message || message.length > LIMITS.message ||
    email.length > LIMITS.email || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
  ) {
    return reply("invalid");
  }

  if (!(await passedTurnstile(read("cf-turnstile-response"), request))) return reply("blocked");

  // Previews show the whole journey without emailing anyone.
  if (env.IS_PREVIEW === "true") return reply("sent");

  try {
    await env.EMAIL.send({
      to: env.LEADS_TO,
      from: env.LEADS_FROM,
      replyTo: email,
      subject: `Website message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
    });
    return reply("sent");
  } catch (error) {
    // Shows in the Worker's logs. Leaves out what the visitor wrote.
    console.error("Contact form email failed", error);
    return reply("failed");
  }
};

async function passedTurnstile(token: string, request: Request): Promise<boolean> {
  if (!token) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get("CF-Connecting-IP") ?? "",
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const result = await response.json<{ success: boolean; hostname?: string }>();
    if (!result.success) return false;
    // Previews and local runs use Cloudflare's test keys, which report a made-up hostname.
    return env.TURNSTILE_TEST_KEYS === "true" || result.hostname === new URL(request.url).hostname;
  } catch {
    return false;
  }
}
