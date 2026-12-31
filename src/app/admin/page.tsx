"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, HandHeart, HeartHandshake, Mail, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Counts = { volunteers: number | null; partners: number | null; messages: number | null; projects: number | null; donations: number | null };

export default function AdminDashboardPage() {
  const [email, setEmail] = useState("");
  const [counts, setCounts] = useState<Counts>({ volunteers: null, partners: null, messages: null, projects: null, donations: null });
  const [finance, setFinance] = useState(false);
  const [error, setError] = useState("Loading secure workspace…");

  useEffect(() => {
    let active = true;
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/`); return; }
      const { data: staff } = await supabase.rpc("has_any_staff_role");
      if (!staff) { await supabase.auth.signOut(); window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/?error=unauthorized`); return; }
      const { data: financeAllowed } = await supabase.rpc("can_manage_finance");
      const [v,p,m,pr,d] = await Promise.all([
        supabase.from("volunteer_applications").select("id", { count:"exact", head:true }).eq("status","new"),
        supabase.from("partner_enquiries").select("id", { count:"exact", head:true }).eq("status","new"),
        supabase.from("contact_messages").select("id", { count:"exact", head:true }).eq("status","new"),
        supabase.from("projects").select("id", { count:"exact", head:true }).eq("status","published"),
        financeAllowed ? supabase.from("donations").select("id", { count:"exact", head:true }) : Promise.resolve({count:null})
      ]);
      if (!active) return;
      setEmail(user.email ?? "staff member"); setFinance(Boolean(financeAllowed));
      setCounts({volunteers:v.count,partners:p.count,messages:m.count,projects:pr.count,donations:d.count});
      setError("");
    };
    load().catch(()=>active && setError("Unable to load the workspace. Check the connection and try again."));
    return () => { active = false; };
  }, []);

  async function signOut() { await createClient().auth.signOut(); window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/`); }
  const cards = [
    {label:"New volunteer applications",value:counts.volunteers,icon:HandHeart},
    {label:"New partner enquiries",value:counts.partners,icon:HeartHandshake},
    {label:"New contact messages",value:counts.messages,icon:Mail},
    {label:"Published projects",value:counts.projects,icon:FileText},
    ...(finance ? [{label:"Donation records",value:counts.donations,icon:ShieldCheck}] : [])
  ];
  return <section className="admin-page">
    <div className="admin-topline"><div><span className="eyebrow">Aabha Trust · Workspace</span><h1>Admin overview</h1><p className="admin-muted">Signed in as {email || "checking access…"}</p></div><button className="admin-signout" onClick={signOut}>Sign out</button></div>
    {error ? <p className="admin-muted" role="status">{error}</p> : null}
    <div className="admin-welcome"><div><ShieldCheck size={20}/><span>Secure staff workspace</span></div><p>Access to records is controlled by Supabase authentication and database row-level security.</p></div>
    <div className="admin-stats">{cards.map(card=>{const Icon=card.icon;return <article className="admin-stat" key={card.label}><div className="admin-stat-icon"><Icon size={19}/></div><p>{card.label}</p><strong>{card.value === null ? "—" : card.value}</strong></article>;})}</div>
    <div className="admin-sections">
      <article className="admin-section-card"><span className="eyebrow">Workspace tools</span><h2>Manage trust operations</h2><p>Review incoming submissions and maintain approved website content.</p><div className="admin-quick-links"><Link href="/admin/enquiries/">Review enquiries <ArrowUpRight size={15}/></Link><Link href="/admin/projects/">Manage projects <ArrowUpRight size={15}/></Link></div><ul><li>Enquiry updates are restricted to staff.</li><li>Project publishing is restricted to content staff.</li><li>Donation records remain finance-role restricted.</li></ul></article>
      <article className="admin-section-card admin-help-card"><span className="eyebrow">Security reminder</span><h2>Protect donor information.</h2><p>Never share staff passwords, donor records, secret API keys or payment screenshots in public channels. Donation status must be reconciled against actual bank or payment records.</p><Link href="/transparency/">Open transparency centre <ArrowUpRight size={15}/></Link></article>
    </div>
  </section>;
}
