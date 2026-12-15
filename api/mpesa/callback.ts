type ApiRequest = { method?: string; body?: unknown };
type ApiResponse = { status: (code: number) => ApiResponse; json: (value: unknown) => void };

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ ResultCode: 1, ResultDesc: "Method not allowed" });
  }

  // Daraja sends the asynchronous transaction result here.
  // The sandbox status endpoint can be queried using the CheckoutRequestID.
  // Do not treat an accepted STK Push request as a completed payment.
  const body = req.body as { Body?: { stkCallback?: { CheckoutRequestID?: string; ResultCode?: number } } } | undefined;
  const callback = body?.Body?.stkCallback;
  if (!callback?.CheckoutRequestID || typeof callback.ResultCode !== "number") {
    return res.status(400).json({ ResultCode: 1, ResultDesc: "Invalid callback payload" });
  }

  return res.status(200).json({ ResultCode: 0, ResultDesc: "Callback received" });
}