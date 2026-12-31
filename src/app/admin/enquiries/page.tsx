"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const statusOptions = ["new","reviewing","accepted","declined","closed"] as const;
type Row = Record<string, unknown> & { id:string; status:string; created_at:string; email?:string; phone?:string; message?:string };
const groups = [
  { title:"Volunteer applications", table:"volunteer_applications", fields:"id,full_name,email,phone,area_of_interest,message,status,created_at", person:"full_name", subject:"area_of_interest" },
  { title:"Partnership enquiries", table:"partner_enquiries", fields:"id,organisation_name,contact_name,email,phone,partnership_type,message,status,created_at", person:"contact_name", subject:"organisation_name" },
  { title:"Contact messages", table:"contact_messages", fields:"id,full_name,email,subject,message,status,created_at", person:"full_name", subject:"subject" }
] as const;

export default function EnquiriesPage() {
  const [records,setRecords] = useState<Record<string,Row[]>>({});
  const [notice,setNotice] = useState("Loading enquiries…");
  const [saving,setSaving] = useState("");
  useEffect(()=>{let active=true; (async()=>{
    const supabase=createClient(); const {data:{user}}=await supabase.auth.getUser();
    if(!user){window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/`);return;}
    const {data:allowed}=await supabase.rpc("has_any_staff_role");
    if(!allowed){window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/login/?error=unauthorized`);return;}
    const results=await Promise.all(groups.map(g=>supabase.from(g.table).select(g.fields).order("created_at",{ascending:false}).limit(50)));
    if(!active)return;
    const next:Record<string,Row[]>={}; results.forEach((r,i)=>{next[groups[i].table]=(r.data??[]) as Row[];});
    setRecords(next);setNotice(results.some(r=>r.error)?"Some inboxes could not be loaded. Check staff permissions.":"");
  })().catch(()=>active&&setNotice("Unable to load enquiries.")); return()=>{active=false;};},[]);
  async function update(table:string,id:string,status:string){
    setSaving(id);setNotice("");
    const {error}=await createClient().from(table).update({status}).eq("id",id);
    if(error)setNotice("Unable to save this status. Your staff role may not allow the update.");
    else setRecords(old=>({...old,[table]:(old[table]??[]).map(r=>r.id===id?{...r,status}:r)}));
    setSaving("");
  }
  return <section className="admin-page"><Link className="admin-back" href="/admin/"><ArrowLeft size={15}/> Admin overview</Link>
    <div className="admin-topline"><div><span className="eyebrow">Inbox · Staff only</span><h1>Enquiries</h1><p className="admin-muted">Review incoming submissions and update their progress.</p></div></div>
    {notice?<p className="admin-muted" role="status">{notice}</p>:null}
    {groups.map(g=><section className="admin-list-section" key={g.table}><div className="admin-list-heading"><h2>{g.title}</h2><span>{records[g.table]?.length??0} recent</span></div>
      {(records[g.table]??[]).length===0?<div className="admin-empty">No submissions available in this section.</div>:(records[g.table]??[]).map(r=><article className="admin-enquiry" key={r.id}><div className="admin-enquiry-main"><div className="admin-enquiry-meta"><strong>{String(r[g.person]??"Contact")}</strong><span>{String(r.email??"")}</span><span>{new Date(r.created_at).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})}</span></div><h3>{String(r[g.subject]??"Submission")}</h3><p>{String(r.message??"No additional message provided.")}</p>{r.phone?<small>Phone: {String(r.phone)}</small>:null}</div>
        <div className="admin-status-form"><label>Status<select value={r.status} onChange={e=>update(g.table,r.id,e.target.value)} disabled={saving===r.id}>{statusOptions.map(s=><option key={s} value={s}>{s[0].toUpperCase()+s.slice(1)}</option>)}</select></label>{saving===r.id?<small>Saving…</small>:null}</div>
      </article>)}</section>)}
  </section>;
}
