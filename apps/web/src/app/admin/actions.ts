"use server";

import { accountCreateSchema, accountUpdateSchema, adminCaseUpdateSchema } from "@propexit/contracts";
import { conversionSchema } from "@propexit/contracts";
import { caseUpdateDetailsSchema } from "@propexit/contracts";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api, bearer, jsonHeaders } from "@/lib/api";
import { requireRole,getStaffToken } from "@/lib/staff-session";

export interface AdminActionState { message?: string; error?: string }

async function tokenOrRedirect() {
  await requireRole("admin")
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  return token;
}

export async function assignAndUpdateCase(reference: string, _: AdminActionState, form: FormData): Promise<AdminActionState> {
  const token = await tokenOrRedirect();
  const rawAssignee = form.get("assigneeAccountId");
  const result = adminCaseUpdateSchema.safeParse({
    status: form.get("status"),
    priority: form.get("priority"),
    nextAction: form.get("nextAction"),
    assigneeAccountId: rawAssignee ? Number(rawAssignee) : null,
    version: Number(form.get("version")),
  });
  if (!result.success) return { error: "Check the case fields and try again." };
  const response = await api("/admin/cases/" + reference, {
    method: "PATCH", headers: { ...jsonHeaders, ...bearer(token) }, body: JSON.stringify(result.data),
  });
  if (response.status === 401) redirect("/staff/sign-in");
  if (response.status === 403) return { error: "You do not have permission for this action." };
  if (response.status === 409) return { error: "This case changed. Reload it before saving." };
  if (!response.ok) return { error: "Unable to save the case." };
  revalidatePath("/admin");
  revalidatePath("/admin/consultations");
  revalidatePath("/staff/consultations");
  revalidatePath("/staff");
  revalidatePath("/admin/consultations/" + reference);
  revalidatePath("/admin/consultations");
  revalidatePath("/admin/cases");
  return { message: "Case updated." };
}

export async function createAccount(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  const token = await tokenOrRedirect();
  const result = accountCreateSchema.safeParse({
    email: form.get("email"), fullName: form.get("fullName"), password: form.get("password"), role: form.get("role"),
  });
  if (!result.success) return { error: "Enter a unique email, name, password and role." };
  const response = await api("/admin/users", {
    method: "POST", headers: { ...jsonHeaders, ...bearer(token) }, body: JSON.stringify(result.data),
  });
  if (response.status === 409) return { error: "An account already uses that email." };
  if (!response.ok) return { error: "Unable to create the account." };
  revalidatePath("/admin/users");
  return { message: "Account created." };
}

export async function updateAccount(id: number, _: AdminActionState, form: FormData): Promise<AdminActionState> {
  const token = await tokenOrRedirect();
  const result = accountUpdateSchema.safeParse({
    fullName: form.get("fullName") || undefined,
    role: form.get("role") || undefined,
    active: form.get("active") === "on",
  });
  if (!result.success) return { error: "Check the account fields." };
  const response = await api("/admin/users/" + id, {
    method: "PATCH", headers: { ...jsonHeaders, ...bearer(token) }, body: JSON.stringify(result.data),
  });
  if (!response.ok) {
    if (response.status === 403) return { error: "The last active administrator must remain protected." };
    return { error: "Unable to update the account." };
  }
  revalidatePath("/admin/users");
  revalidatePath("/admin/consultations");
  revalidatePath("/staff/consultations");
  revalidatePath("/staff");
  return { message: "Account access updated." };
}

export async function convertEnquiry(reference: string, _: AdminActionState, form: FormData): Promise<AdminActionState> {
  const token = await tokenOrRedirect();
  const result = conversionSchema.safeParse({
    version: Number(form.get("version")),
    clientId: form.get("clientId") ? Number(form.get("clientId")) : null,
    confirmIdentity: form.get("confirmIdentity") === "on" ? true : undefined,
    fullName: form.get("fullName") || undefined,
    email: form.get("email") || undefined,
    phone: form.get("phone") || undefined,
    createClient: form.get("createClient") === "on",
  });
  if (!result.success) return { error: "Confirm identity and create or link a client before conversion." };
  const response = await api("/admin/consultations/" + reference + "/convert", {
    method:"POST",headers:{...jsonHeaders,...bearer(token)},body:JSON.stringify(result.data),
  });
  if (!response.ok) {
    if (response.status === 409) return { error:"The enquiry changed. Reload it before conversion." };
    return { error:"Unable to convert the enquiry." };
  }
  revalidatePath("/admin/consultations");
  revalidatePath("/admin/cases");
  const converted = await response.json() as { caseId:number };
  redirect("/admin/cases/" + converted.caseId);
}

export async function updateCaseDetails(caseId: number, _: AdminActionState, form: FormData): Promise<AdminActionState> {
  const token = await tokenOrRedirect();
  const result = caseUpdateDetailsSchema.safeParse({
    status: form.get("status"),
    originalDeadline: form.get("originalDeadline") || null,
    noticeDeadline: form.get("noticeDeadline") || null,
    nextAction: form.get("nextAction"),
    version: Number(form.get("version")),
  });
  if (!result.success) return { error:"Check the case status and deadlines." };
  const response=await api("/cases/"+caseId,{
    method:"PATCH",headers:{...jsonHeaders,...bearer(token)},body:JSON.stringify(result.data),
  });
  if (response.status===409) return { error:"This case changed. Reload it before saving." };
  if (!response.ok) return { error:"Unable to update the case." };
  revalidatePath("/admin/cases/"+caseId);
  revalidatePath("/staff/cases-detail/"+caseId);
  return { message:"Case details updated." };
}
