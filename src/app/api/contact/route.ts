import { FORM_SUBMIT_URL } from "@/data/content";

const ALLOWED_HOSTNAMES = new Set([
  "www.schmittystimeout.com",
  "schmittystimeout.com",
  "localhost",
  "127.0.0.1",
]);

type FormPayload = Record<string, unknown>;

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim();
  return request.headers.get("x-real-ip") ?? undefined;
}

export async function POST(request: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return Response.json(
      { success: false, error: "Unable to send your message. Please try again or call us." },
      { status: 500 },
    );
  }

  let body: FormPayload;
  try {
    body = (await request.json()) as FormPayload;
  } catch {
    return Response.json({ success: false, error: "Unable to send your message. Please try again or call us." }, { status: 400 });
  }

  const token = typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";
  if (!token || token.length > 2048) {
    return Response.json(
      { success: false, error: "Please complete the verification check and try again." },
      { status: 400 },
    );
  }

  const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret,
      response: token,
      ...(clientIp(request) ? { remoteip: clientIp(request)! } : {}),
    }),
  });

  const verification = (await verifyResponse.json().catch(() => null)) as
    | { success?: boolean; hostname?: string }
    | null;

  const hostname = verification?.hostname ?? "";
  const hostnameAllowed =
    ALLOWED_HOSTNAMES.has(hostname) || hostname.endsWith(".vercel.app");

  if (!verifyResponse.ok || verification?.success !== true || !hostnameAllowed) {
    return Response.json(
      { success: false, error: "Verification failed. Please try again." },
      { status: 403 },
    );
  }

  const { turnstileToken: _token, ...payload } = body;
  const formResponse = await fetch(FORM_SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const formBody = (await formResponse.json().catch(() => null)) as
    | { success?: boolean; error?: string; redirect_url?: string }
    | null;

  if (!formResponse.ok || formBody?.success === false) {
    return Response.json(
      {
        success: false,
        error: formBody?.error || "Unable to send your message. Please try again or call us.",
      },
      { status: formResponse.ok ? 502 : formResponse.status },
    );
  }

  return Response.json(formBody ?? { success: true });
}
