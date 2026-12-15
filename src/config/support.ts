/**
 * Wende Nyasaye voluntary support settings.
 *
 * Keep payments disabled until the receiving organisation/account is
 * authorised and the M-Pesa details have been verified.
 * These values can be changed later without redesigning the Support page.
 */
export const supportSettings = {
  enabled: false,
  provider: "mpesa" as const,
  recipientName: "",
  paybill: "",
  tillNumber: "",
  accountReference: "WENDE NYASAYE",
  presetAmounts: [50, 100, 200, 500],
  minimumAmount: 10,
  maximumAmount: 150000,
};
