import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, FileText, HandHeart, HeartHandshake, Mail, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

async function countRows(
  supabase: Awaited<ReturnType<typeof createClient>>,
  table: "volunteer_applications" | "partner_enquiries" | "contact_messages" | "projects" | "donations",
  filter?: { column: string; value: string },
) {
  let query = supabase.from(table).select("*", { count: "exact", head: true });
  if (filter) query = query.eq(filter.column, filter.value);
  const { count, error } = await query;
  return error ? null : (count ?? 0);
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: allowed, error: roleError } = await supabase.rpc("has_any_staff_role");
  if (roleError || !allowed) redirect("/admin/login?error=unauthorized");

  const { data: financeAllowed } = await supabase.rpc("can_manage_finance");
  const [volunteers, partners, messages, publishedProjects, donations] = await Promise.all([
    countRows(supabase, "volunteer_applications", { column: "status", value: "new" }),
    countRows(supabase, "partner_enquiries", { column: "status", value: "new" }),
    countRows(supabase, "contact_messages", { column: "status", value: "new" }),
    countRows(supabase, "projects", { column: "status", value: "published" }),
    financeAllowed ? countRows(supabase, "donations") : Promise.resolve(null),
  ]);

  const cards = [
    { label: "New volunteer applications", value: volunteers, icon: HandHeart },
    { label: "New partner enquiries", value: partners, icon: HeartHandshake },
    { label: "New contact messages", value: messages, icon: Mail },
    { label: "Published projects", value: publishedProjects, icon: FileText },
    ...(financeAllowed ? [{ label: "Donation records", value: donations, icon: ShieldCheck }] : []),
  ];

  return (
    <section className="admin-page">
      <div className="admin-topline">
        <div><span className="eyebrow">Aabha Trust · Workspace</span><h1>Admin overview</h1><p className="admin-muted">Signed in as {user.email ?? "staff member"}</p></div>
        <form action="/auth/signout" method="post"><button className="admin-signout" type="submit">Sign out</button></form>
      </div>
      <div className="admin-welcome"><div><ShieldCheck size={20} /><span>Secure staff workspace</span></div><p>Use this workspace to review incoming enquiries and maintain approved website content. Access to each record is controlled by your assigned staff role.</p></div>
      <div className="admin-stats">
        {cards.map((card) => {
          const Icon = card.icon;
          return <article className="admin-stat" key={card.label}><div className="admin-stat-icon"><Icon size={19} /></div><p>{card.label}</p><strong>{card.value === null ? "—" : card.value}</strong></article>;
        })}
      </div>
      <div className="admin-sections">
        <article className="admin-section-card"><span className="eyebrow">Next workspace modules</span><h2>Manage trust operations</h2><p>The secure foundation is in place. The next development step is to connect these records to dedicated review screens, content editing and activity history.</p><ul><li>Review volunteer, partner and contact submissions</li><li>Create and publish approved project information</li><li>Review donations with finance permissions</li><li>Track administrative changes</li></ul></article>
        <article className="admin-section-card admin-help-card"><span className="eyebrow">Security reminder</span><h2>Protect donor information.</h2><p>Never share staff passwords, donor records, secret API keys or payment screenshots in public channels. Donation status must be reconciled against actual bank or payment records.</p><Link href="/transparency">Open transparency centre <ArrowUpRight size={15} /></Link></article>
      </div>
    </section>
  );
}
