export const shareChannels = ["copy", "whatsapp", "linkedin", "x", "email"] as const;
export type ShareChannel = (typeof shareChannels)[number];

export function referralAttribution(search: string) {
  const params = new URLSearchParams(search);
  const code = params.get("ref") ?? "";
  const source = params.get("utm_source") ?? "";
  const validCode = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(code);
  const channel = shareChannels.find((channel) => channel === source);
  return { referral_code: validCode ? code : "", referral_channel: validCode ? channel ?? "other" : "direct" };
}

export function referralUrl(origin: string, code: string, channel: ShareChannel) {
  const url = new URL("/", origin);
  url.searchParams.set("ref", code);
  url.searchParams.set("utm_source", channel);
  url.searchParams.set("utm_medium", "referral");
  url.hash = "waitlist";
  return url.toString();
}