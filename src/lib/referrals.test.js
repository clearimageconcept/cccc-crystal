import { describe, expect, test } from "bun:test";
import { referralAttribution, referralUrl, shareChannels } from "./referrals.ts";

const code = "aabbccdd-1234-4567-8899-aabbccddeeff";
describe("referral signup attribution", () => {
  for (const channel of shareChannels) {
    test(`${channel} sharing retains its referral code and channel`, () => {
      const url = new URL(referralUrl("https://cccc-crystal.lovable.app", code, channel));
      expect(referralAttribution(url.search)).toEqual({ referral_code: code, referral_channel: channel });
      expect(url.hash).toBe("#waitlist");
    });
  }
  test("unattributed signups are direct", () => {
    expect(referralAttribution("?utm_source=linkedin")).toEqual({ referral_code: "", referral_channel: "direct" });
  });
  test("unrecognised referral channels cannot create arbitrary channel names", () => {
    expect(referralAttribution(`?ref=${code}&utm_source=private-email@example.com`).referral_channel).toBe("other");
  });
});