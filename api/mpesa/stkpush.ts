type ApiRequest = { method?: string; body?: unknown };
type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (value: unknown) => void;
};

const SANDBOX_URL = "https://sandbox.safaricom.co.ke";

function env(name: string): string {
  return process.env[name] || "";
}

function jsonError(res: ApiResponse, status: number, message: string) {
  res.status(status).json({ error: message });
}

function normalizePhone(value: unknown): string | null {
  if (typeof value !== "string") return null;
  // Accept common Kenyan formats: 07..., 01..., 2547..., +2547..., with spaces/dashes.
  const digits = value.trim().replace(/[\s().+-]/g, "");
  if (/^0[17]\d{8}$/.test(digits)) return "254" + digits.slice(1);
  if (/^254[17]\d{8}$/.test(digits)) return digits;
  if (/^[17]\d{8}$/.test(digits)) return "254" + digits;
  return null;
}

function nairobiTimestamp(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value || "";
  return get("year") + get("month") + get("day") + get("hour") + get("minute") + get("second");
}

async function getAccessToken(): Promise<string> {
  const key = env("MPESA_CONSUMER_KEY");
  const secret = env("MPESA_CONSUMER_SECRET");
  if (!key || !secret) throw new Error("Daraja credentials are not configured.");
  const basic = Buffer.from(key + ":" + secret).toString("base64");
  const response = await fetch(SANDBOX_URL + "/oauth/v1/generate?grant_type=client_credentials", {
    headers: { Authorization: "Basic " + basic },
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error("Safaricom authentication failed.");
  return data.access_token as string;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return jsonError(res, 405, "Method not allowed.");
  if (env("MPESA_ENV") !== "sandbox") return jsonError(res, 403, "Only sandbox payments are enabled.");

  const body = (req.body || {}) as { phone?: unknown; amount?: unknown };
  const phone = normalizePhone(body.phone);
  const amount = Number(body.amount);
  if (!phone) return jsonError(res, 400, "Enter a valid Kenyan mobile number, e.g. 0712345678 or +254712345678.");
  if (!Number.isInteger(amount) || amount < 1 || amount > 150000) {
    return jsonError(res, 400, "Enter a whole amount between KES 1 and KES 150,000.");
  }

  const shortcode = env("MPESA_SHORTCODE");
  const passkey = env("MPESA_PASSKEY");
  const callbackUrl = env("MPESA_CALLBACK_URL");
  if (!shortcode || !passkey || !callbackUrl) {
    return jsonError(res, 500, "Sandbox shortcode, passkey, or callback URL is missing.");
  }
  if (!callbackUrl.startsWith("https://")) {
    return jsonError(res, 500, "The callback URL must use HTTPS.");
  }

  try {
    const token = await getAccessToken();
    const timestamp = nairobiTimestamp();
    const password = Buffer.from(shortcode + passkey + timestamp).toString("base64");
    const payload = {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phone,
      PartyB: shortcode,
      PhoneNumber: phone,
      CallBackURL: callbackUrl,
      AccountReference: "WENDEHYMN",
      TransactionDesc: "Hymnal support",
    };

    const response = await fetch(SANDBOX_URL + "/mpesa/stkpush/v1/processrequest", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.errorMessage || "Safaricom rejected the STK Push request." });
    }
    return res.status(200).json({
      accepted: data.ResponseCode === "0",
      customerMessage: data.CustomerMessage || "Request submitted. Check your phone.",
      checkoutRequestId: data.CheckoutRequestID || null,
      merchantRequestId: data.MerchantRequestID || null,
      responseDescription: data.ResponseDescription || null,
    });
  } catch (error) {
    return jsonError(res, 502, error instanceof Error ? error.message : "Unable to contact Safaricom.");
  }
}