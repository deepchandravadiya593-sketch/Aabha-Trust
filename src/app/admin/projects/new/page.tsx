import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { createProject } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: allowed, error } = await supabase.rpc("can_manage_content");
  if (error || !allowed) redirect("/admin/login?error=unauthorized");

  return <section className="admin-page">
    <Link className="admin-back" href="/admin/projects"><ArrowLeft size={15}/> Back to projects</Link>
    <div className="admin-topline"><div><span className="eyebrow">Content · New record</span><h1>Create project</h1><p className="admin-muted">New projects are saved as drafts and are not shown publicly until approved and published.</p></div></div>
    <form action={createProject} className="admin-project-form">
      <label htmlFor="project-title">Project title</label><input id="project-title" name="title" minLength={3} maxLength={140} required placeholder="Enter the approved project name"/>
      <label htmlFor="project-slug">URL slug</label><input id="project-slug" name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxLength={100} required placeholder="example-project"/>
      <label htmlFor="project-summary">Short summary</label><textarea id="project-summary" name="summary" minLength={10} maxLength={280} required rows={3} placeholder="A short, verified description for the website"/>
      <label htmlFor="project-description">Full description (optional)</label><textarea id="project-description" name="description" maxLength={10000} rows={8} placeholder="Add approved project details. Avoid unverified claims or personal beneficiary information."/>
      <p className="admin-form-hint">Only use information and images authorised by Aabha Trust. This record will start as a draft.</p>
      <button className="button button-dark" type="submit">Save as draft</button>
    </form>
  </section>;
}
