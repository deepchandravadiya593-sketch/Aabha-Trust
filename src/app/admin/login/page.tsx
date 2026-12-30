"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError("Sign-in failed. Check your email and password, then try again.");
      setLoading(false);
      return;
    }

    const { data: allowed, error: roleError } = await supabase.rpc("has_any_staff_role");
    if (roleError || !allowed) {
      await supabase.auth.signOut();
      setError("This account does not have Aabha Trust staff access.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <section className="admin-login-wrap">
      <div className="admin-login-card">
        <div className="admin-login-mark"><LockKeyhole size={21} /></div>
        <span className="eyebrow">Aabha Trust · Secure access</span>
        <h1>Administrator sign in</h1>
        <p className="admin-muted">Sign in with the staff account created by the Trust administrator.</p>
        <form className="admin-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          {error ? <p className="admin-error" role="alert">{error}</p> : null}
          <button className="button button-dark admin-submit" type="submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"} <ArrowRight size={16} />
          </button>
        </form>
        <p className="admin-login-foot"><Link href="/">← Return to public website</Link></p>
      </div>
    </section>
  );
}
