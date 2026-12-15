/**
 * Wende Nyasaye voluntary support settings.
 *
 * Update the recipient details here when an authorised AIC payment
 * destination is ready. This is manual Send Money guidance, not an
 * automated or verified payment integration.
 */
export const supportSettings = {
  enabled: true,
  provider: "mpesa" as const,
  recipientName: "",
  phoneNumber: "0768357623",
  paybill: "",
  tillNumber: "",
  accountReference: "WENDE NYASAYE",
  presetAmounts: [50, 100, 200, 500],
  minimumAmount: 10,
  maximumAmount: 150000,
};
