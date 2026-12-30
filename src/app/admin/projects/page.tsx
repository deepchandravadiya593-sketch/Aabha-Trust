import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateProjectStatus } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: allowed, error } = await supabase.rpc("can_manage_content");
  if (error || !allowed) redirect("/admin/login?error=unauthorized");
  const { data: projects, error: projectsError } = await supabase.from("projects").select("id,title,slug,summary,status,created_at,updated_at").order("updated_at", { ascending: false });
  if (projectsError) throw new Error("Unable to load project records.");

  return <section className="admin-page">
    <Link className="admin-back" href="/admin"><ArrowLeft size={15}/> Admin overview</Link>
    <div className="admin-topline"><div><span className="eyebrow">Content · Editors and admins</span><h1>Projects</h1><p className="admin-muted">Create project records as drafts, then publish only verified and approved information.</p></div><Link href="/admin/projects/new" className="button button-dark"><Plus size={16}/> New project</Link></div>
    <div className="admin-project-list">{(projects ?? []).length === 0 ? <div className="admin-empty">No projects have been created yet.</div> : projects?.map((project) => <article className="admin-project-row" key={project.id}><div><span className={"admin-project-status status-"+project.status}>{project.status}</span><h2>{project.title}</h2><p>{project.summary}</p><small>/{project.slug}</small></div><form action={updateProjectStatus} className="admin-status-form"><input type="hidden" name="id" value={project.id}/><label>Status<select name="status" defaultValue={project.status}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label><button type="submit">Save status</button></form></article>)}</div>
  </section>;
}
