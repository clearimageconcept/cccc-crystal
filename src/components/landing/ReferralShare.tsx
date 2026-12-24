import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Copy, Mail } from "lucide-react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SiX } from "react-icons/si";
import { recordReferralShare } from "@/lib/waitlist.functions";
import { referralUrl, type ShareChannel } from "@/lib/referrals";
import { track } from "@/lib/analytics";

export function ReferralShare({ id, code, token }: { id: string; code: string; token: string }) {
  const record = useServerFn(recordReferralShare);
  const mutation = useMutation({ mutationFn: record });
  const [copying, setCopying] = useState(false);
  async function share(channel: ShareChannel) {
    const url = referralUrl(window.location.origin, code, channel);
    const text = "Join me on the CIROAS waitlist. Make smarter advertising decisions before you spend.";
    try {
      if (channel === "copy") { setCopying(true); await navigator.clipboard.writeText(url); toast.success("Referral link copied."); }
      else {
        const destination = channel === "whatsapp" ? `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`
          : channel === "linkedin" ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
          : channel === "x" ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
          : `mailto:?subject=${encodeURIComponent("Join the CIROAS waitlist")}&body=${encodeURIComponent(`${text}\n\n${url}`)}`;
        if (channel === "email") window.location.href = destination;
        else { const popup = window.open(destination, "_blank"); if (!popup) { toast.error("Allow the sharing window, then try again."); return; } popup.opener = null; }
      }
      window.__lovableEvents?.track?.("project.referral_share", { channel });
      track("referral_share", { channel });
      const result = await mutation.mutateAsync({ data: { id, token, channel } });
      if (!result.ok) toast.error("Sharing is ready, but we couldn't record this action.");
    } catch { toast.error(channel === "copy" ? "We couldn't copy your link. Please try again." : "We couldn't record your share. Please try again."); }
    finally { setCopying(false); }
  }
  return <section className="mt-8 border-t border-border pt-8 text-center" aria-label="Share CIROAS">
    <h3 className="text-heading font-display text-2xl font-semibold">Better decisions are worth sharing.</h3>
    <p className="mt-3 text-sm text-muted-foreground">Invite a fellow marketer. Your link helps us see which channels bring our community together.</p>
    <div className="mt-5 flex flex-wrap justify-center gap-2">{[{ channel: "copy", label: "Copy referral link", Icon: Copy }, { channel: "whatsapp", label: "WhatsApp", Icon: FaWhatsapp }, { channel: "linkedin", label: "LinkedIn", Icon: FaLinkedin }, { channel: "x", label: "X", Icon: SiX }, { channel: "email", label: "Email", Icon: Mail }].map(({ channel, label, Icon }) => <button key={channel} disabled={copying || mutation.isPending} onClick={() => share(channel as ShareChannel)} className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm text-primary hover:bg-accent disabled:opacity-50"><Icon size={16} />{label}</button>)}</div>
  </section>;
}