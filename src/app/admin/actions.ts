"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const submissionStatuses = ["new", "reviewing", "accepted", "declined", "closed"] as const;
const projectStatuses = ["draft", "published", "archived"] as const;

async function requireStaff(permission: "staff" | "content") {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: allowed, error } = await supabase.rpc(
    permission === "content" ? "can_manage_content" : "has_any_staff_role",
  );
  if (error || !allowed) redirect("/admin/login?error=unauthorized");
  return { supabase, user };
}

export async function updateSubmissionStatus(formData: FormData) {
  const table = String(formData.get("table") ?? "");
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const allowedTables = ["volunteer_applications", "partner_enquiries", "contact_messages"] as const;
  if (!allowedTables.includes(table as (typeof allowedTables)[number])) return;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  if (!submissionStatuses.includes(status as (typeof submissionStatuses)[number])) return;

  const { supabase } = await requireStaff("staff");
  const { error } = await supabase.from(table as (typeof allowedTables)[number]).update({ status: status as (typeof submissionStatuses)[number] }).eq("id", id);
  if (error) throw new Error("Unable to update submission status.");
  revalidatePath("/admin");
  revalidatePath("/admin/enquiries");
}

export async function createProject(formData: FormData) {
  const { supabase, user } = await requireStaff("content");
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const summary = String(formData.get("summary") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (title.length < 3 || title.length > 140) throw new Error("Project title must be 3–140 characters.");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) throw new Error("Enter a valid URL slug.");
  if (summary.length < 10 || summary.length > 280) throw new Error("Project summary must be 10–280 characters.");
  if (description.length > 10000) throw new Error("Project description is too long.");

  const { error } = await supabase.from("projects").insert({
    title, slug, summary, description: description || null, status: "draft", created_by: user.id,
  });
  if (error) throw new Error("Unable to create project. Check that the URL slug is unique.");
  revalidatePath("/admin/projects");
  redirect("/admin/projects?created=1");
}

export async function updateProjectStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  if (!projectStatuses.includes(status as (typeof projectStatuses)[number])) return;
  const { supabase } = await requireStaff("content");
  const { error } = await supabase.from("projects").update({ status: status as (typeof projectStatuses)[number] }).eq("id", id);
  if (error) throw new Error("Unable to update project status.");
  revalidatePath("/admin/projects");
  revalidatePath("/");
}
