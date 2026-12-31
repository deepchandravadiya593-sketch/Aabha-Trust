"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import { ArrowLeft,Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Project={id:string;title:string;slug:string;summary:string;status:"draft"|"published"|"archived"};
export default function AdminProjectsPage(){
 const [projects,setProjects]=useState<Project[]>([]);const [notice,setNotice]=useState("Loading projects…");
 useEffect(()=>{let active=true;(async()=>{const supabase=createClient();const {data:{user}}=await supabase.auth.getUser();if(!user){window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/`);return;}const {data:allowed}=await supabase.rpc("can_manage_content");if(!allowed){window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/?error=unauthorized`);return;}const {data,error}=await supabase.from("projects").select("id,title,slug,summary,status").order("updated_at",{ascending:false});if(!active)return;if(error)setNotice("Unable to load projects.");else{setProjects((data??[]) as Project[]);setNotice("");}})().catch(()=>active&&setNotice("Unable to load projects."));return()=>{active=false;};},[]);
 async function update(id:string,status:Project["status"]){const {error}=await createClient().from("projects").update({status}).eq("id",id);if(error)setNotice("Unable to update project status. Check your content role.");else setProjects(old=>old.map(p=>p.id===id?{...p,status}:p));}
 return <section className="admin-page"><Link className="admin-back" href="/admin/"><ArrowLeft size={15}/> Admin overview</Link><div className="admin-topline"><div><span className="eyebrow">Content · Editors and admins</span><h1>Projects</h1><p className="admin-muted">Create project records as drafts, then publish approved information.</p></div><Link href="/admin/projects/new/" className="button button-dark"><Plus size={16}/> New project</Link></div>{notice?<p className="admin-muted" role="status">{notice}</p>:null}
 <div className="admin-project-list">{projects.length===0?<div className="admin-empty">No projects have been created yet.</div>:projects.map(p=><article className="admin-project-row" key={p.id}><div><span className={"admin-project-status status-"+p.status}>{p.status}</span><h2>{p.title}</h2><p>{p.summary}</p><small>/{p.slug}</small></div><div className="admin-status-form"><label>Status<select value={p.status} onChange={e=>update(p.id,e.target.value as Project["status"])}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label></div></article>)}</div>
 </section>;
}
