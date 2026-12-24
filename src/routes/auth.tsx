import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/ciroas-logo.png.asset.json";
import { ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Admin sign-in | CIROAS" }, { name: "description", content: "Secure sign-in for CIROAS waitlist administrators." }, { name: "robots", content: "noindex, nofollow" }, { property: "og:title", content: "CIROAS admin sign-in" }, { property: "og:description", content: "Private waitlist administration." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AuthPage,
});
function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => { supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user))); }, []);
  async function login() {
    setLoading(true); setMessage("");
    try {
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) setMessage("Sign-in couldn't finish. Please try again.");
      else if (!result.redirected) await navigate({ to: "/admin" });
    } catch { setMessage("Sign-in couldn't finish. Please try again."); }
    finally { setLoading(false); }
  }
  return <main className="min-h-screen flex items-center justify-center px-6"><div className="max-w-md w-full rounded-3xl bg-card border border-border p-9 shadow-xl"><img src={logo.url} alt="CIROAS" width={52} height={52} /><div className="flex gap-2 items-center text-primary mt-8"><ShieldCheck size={20} /><span>Private workspace</span></div><h1 className="font-display text-3xl text-heading font-semibold mt-3">Admin sign-in</h1><p className="text-muted-foreground mt-3 mb-7">Review the waitlist, Early Testers, demo requests and referral channels. Only admins and invited viewers can access signup data. Viewers must use their invited email.</p>{signedIn ? <><Link to="/admin" className="btn-primary block rounded-full px-6 py-3 text-center">Open admin dashboard</Link><button className="block mx-auto mt-4 text-sm text-primary" onClick={async () => { await supabase.auth.signOut(); setSignedIn(false); }}>Sign out</button></> : <button onClick={login} disabled={loading} className="google-sign-in w-full rounded-full px-3 py-3 flex items-center justify-center gap-2.5 text-sm font-medium disabled:opacity-60"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>{loading ? "Signing in…" : "Sign in with Google"}</button>}{message && <p role="alert" className="text-destructive text-sm mt-4">{message}</p>}<Link to="/" className="block text-center text-primary text-sm mt-7">Back to CIROAS</Link></div></main>;
}