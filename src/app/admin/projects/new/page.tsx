"use client";

import Link from "next/link";
import { FormEvent,useEffect,useState } from "react";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function NewProjectPage(){
 const [allowed,setAllowed]=useState(false);const [notice,setNotice]=useState("Checking access…");const [saving,setSaving]=useState(false);
 useEffect(()=>{(async()=>{const supabase=createClient();const {data:{user}}=await supabase.auth.getUser();if(!user){window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/`);return;}const {data}=await supabase.rpc("can_manage_content");if(!data){window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/?error=unauthorized`);return;}setAllowed(true);setNotice("");})().catch(()=>setNotice("Unable to verify staff access."));},[]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setSaving(true);setNotice("");const f=new FormData(e.currentTarget);const title=String(f.get("title")??"").trim(),slug=String(f.get("slug")??"").trim().toLowerCase(),summary=String(f.get("summary")??"").trim(),description=String(f.get("description")??"").trim();
 if(title.length<3||title.length>140||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||slug.length>100||summary.length<10||summary.length>280||description.length>10000){setNotice("Please check the title, URL slug, summary and description lengths.");setSaving(false);return;}
 const {data:{user}}=await createClient().auth.getUser();const {error}=await createClient().from("projects").insert({title,slug,summary,description:description||null,status:"draft",created_by:user?.id});
 if(error)setNotice("Unable to create project. Check that the slug is unique and your content role is active.");else window.location.assign(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/projects/?created=1`);setSaving(false);
 }
 return <section className="admin-page"><Link className="admin-back" href="/admin/projects/"><ArrowLeft size={15}/> Back to projects</Link><div className="admin-topline"><div><span className="eyebrow">Content · New record</span><h1>Create project</h1><p className="admin-muted">New projects are saved as drafts and are not shown publicly until approved and published.</p></div></div>{notice?<p className="admin-muted" role="status">{notice}</p>:null}
 {allowed?<form onSubmit={submit} className="admin-project-form"><label htmlFor="project-title">Project title</label><input id="project-title" name="title" minLength={3} maxLength={140} required/><label htmlFor="project-slug">URL slug</label><input id="project-slug" name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxLength={100} required/><label htmlFor="project-summary">Short summary</label><textarea id="project-summary" name="summary" minLength={10} maxLength={280} required rows={3}/><label htmlFor="project-description">Full description (optional)</label><textarea id="project-description" name="description" maxLength={10000} rows={8}/><p className="admin-form-hint">Only use information and images authorised by Aabha Trust. This record will start as a draft.</p><button className="button button-dark" type="submit" disabled={saving}>{saving?"Saving…":"Save as draft"}</button></form>:null}</section>;
}
