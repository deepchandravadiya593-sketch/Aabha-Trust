import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateSubmissionStatus } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

const statusOptions = ["new", "reviewing", "accepted", "declined", "closed"];

export default async function EnquiriesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: allowed, error: roleError } = await supabase.rpc("has_any_staff_role");
  if (roleError || !allowed) redirect("/admin/login?error=unauthorized");

  const [volunteersResult, partnersResult, messagesResult] = await Promise.all([
    supabase.from("volunteer_applications").select("id,full_name,email,phone,area_of_interest,message,status,created_at").order("created_at", { ascending: false }).limit(50),
    supabase.from("partner_enquiries").select("id,organisation_name,contact_name,email,phone,partnership_type,message,status,created_at").order("created_at", { ascending: false }).limit(50),
    supabase.from("contact_messages").select("id,full_name,email,subject,message,status,created_at").order("created_at", { ascending: false }).limit(50),
  ]);

  const groups = [
    { title: "Volunteer applications", table: "volunteer_applications", items: volunteersResult.data ?? [], kind: "volunteer" },
    { title: "Partnership enquiries", table: "partner_enquiries", items: partnersResult.data ?? [], kind: "partner" },
    { title: "Contact messages", table: "contact_messages", items: messagesResult.data ?? [], kind: "contact" },
  ];

  return <section className="admin-page">
    <Link className="admin-back" href="/admin"><ArrowLeft size={15}/> Admin overview</Link>
    <div className="admin-topline"><div><span className="eyebrow">Inbox · Staff only</span><h1>Enquiries</h1><p className="admin-muted">Review incoming submissions and update their progress. Records are visible only to authorised staff.</p></div></div>
    {groups.map((group) => <section className="admin-list-section" key={group.table}>
      <div className="admin-list-heading"><h2>{group.title}</h2><span>{group.items.length} recent</span></div>
      {group.items.length === 0 ? <div className="admin-empty">No submissions available in this section.</div> : group.items.map((item) => {
        const record = item as Record<string, unknown>;
        const person = group.kind === "partner" ? String(record.contact_name ?? "Contact") : String(record.full_name ?? "Contact");
        const subject = group.kind === "partner" ? String(record.organisation_name ?? "Organisation") : group.kind === "volunteer" ? String(record.area_of_interest ?? "Volunteer application") : String(record.subject ?? "Website message");
        return <article className="admin-enquiry" key={String(record.id)}>
          <div className="admin-enquiry-main"><div className="admin-enquiry-meta"><strong>{person}</strong><span>{String(record.email ?? "")}</span><span>{new Date(String(record.created_at)).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span></div><h3>{subject}</h3><p>{String(record.message ?? "No additional message provided.")}</p>{record.phone ? <small>Phone: {String(record.phone)}</small> : null}</div>
          <form action={updateSubmissionStatus} className="admin-status-form"><input type="hidden" name="table" value={group.table}/><input type="hidden" name="id" value={String(record.id)}/><label>Status<select name="status" defaultValue={String(record.status)}>{statusOptions.map((status) => <option value={status} key={status}>{status[0].toUpperCase()+status.slice(1)}</option>)}</select></label><button type="submit">Save status</button></form>
        </article>;
      })}
    </section>)}
  </section>;
}
