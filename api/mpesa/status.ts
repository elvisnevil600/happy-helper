type ApiRequest = { method?: string; body?: unknown };
type ApiResponse = { status: (code: number) => ApiResponse; json: (value: unknown) => void };

const SANDBOX_URL = "https://sandbox.safaricom.co.ke";
const env = (name: string) => process.env[name] || "";

function timestamp() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value || "";
  return get("year") + get("month") + get("day") + get("hour") + get("minute") + get("second");
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  if (env("MPESA_ENV") !== "sandbox") return res.status(403).json({ error: "Only sandbox queries are enabled." });

  const body = (req.body || {}) as { checkoutRequestId?: unknown };
  const checkoutRequestId = typeof body.checkoutRequestId === "string" ? body.checkoutRequestId.trim() : "";
  if (!/^ws_CO_[A-Za-z0-9_-]+$/.test(checkoutRequestId)) {
    return res.status(400).json({ error: "Invalid checkout request ID." });
  }

  const shortcode = env("MPESA_SHORTCODE");
  const passkey = env("MPESA_PASSKEY");
  const key = env("MPESA_CONSUMER_KEY");
  const secret = env("MPESA_CONSUMER_SECRET");
  if (!shortcode || !passkey || !key || !secret) {
    return res.status(500).json({ error: "Sandbox credentials are not configured." });
  }

  try {
    const basic = Buffer.from(key + ":" + secret).toString("base64");
    const tokenResponse = await fetch(SANDBOX_URL + "/oauth/v1/generate?grant_type=client_credentials", {
      headers: { Authorization: "Basic " + basic },
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.access_token) {
      return res.status(502).json({ error: "Safaricom authentication failed." });
    }

    const time = timestamp();
    const password = Buffer.from(shortcode + passkey + time).toString("base64");
    const queryResponse = await fetch(SANDBOX_URL + "/mpesa/stkpushquery/v1/query", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + tokenData.access_token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: time,
        CheckoutRequestID: checkoutRequestId,
      }),
    });
    const result = await queryResponse.json();
    if (!queryResponse.ok) {
      return res.status(queryResponse.status).json({ error: result.errorMessage || "Unable to query payment status." });
    }

    return res.status(200).json({
      resultCode: result.ResultCode ?? null,
      resultDescription: result.ResultDesc || result.ResponseDescription || "Payment status is pending.",
      responseCode: result.ResponseCode ?? null,
    });
  } catch {
    return res.status(502).json({ error: "Unable to contact Safaricom." });
  }
}