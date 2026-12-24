"use server";

import { caseUpdateSchema, staffCredentialsSchema } from "@propexit/contracts";
import { conversionSchema } from "@propexit/contracts";
import { caseUpdateDetailsSchema } from "@propexit/contracts";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { api, jsonHeaders, bearer } from "@/lib/api";
import { requireRole,getStaffToken, staffCookie, staffCookieSettings } from "@/lib/staff-session";

export interface ActionState { message?: string; error?: string }

export async function signIn(_: ActionState, form: FormData): Promise<ActionState> {
  const credentials = staffCredentialsSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!credentials.success) return { error: "Enter a valid email address and password." };

  let response: Response;
  try {
    response = await api("/staff/session", {
      method: "POST", headers: jsonHeaders, body: JSON.stringify(credentials.data),
    });
  } catch {
    return { error: "The staff service is unavailable. Try again." };
  }
  if (response.status === 429) return { error: "Too many sign-in attempts. Wait a minute and try again." };
  if (!response.ok) return { error: "The email or password was not recognized." };
  const { token, expiresIn, role } = await response.json() as { token: string; expiresIn: number; role: "admin" | "staff" };
  (await cookies()).set(staffCookie, token, { ...staffCookieSettings, maxAge: expiresIn });
  redirect(role === "admin" ? "/admin" : "/staff");
}

export async function signOut() {
  (await cookies()).set(staffCookie, "", { ...staffCookieSettings, maxAge: 0 });
  redirect("/staff/sign-in");
}

export async function updateTriage(reference: string, _: ActionState, form: FormData): Promise<ActionState> {
  if (!/^PX-[A-F0-9]{20}$/.test(reference)) return { error: "This case reference is invalid." };
  await requireRole("staff")
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  const result = caseUpdateSchema.safeParse({
    status: form.get("status"), priority: form.get("priority"),
    nextAction: form.get("nextAction"), version: Number(form.get("version")),
  });
  if (!result.success) return { error: "Check the triage fields and try again." };
  let response: Response;
  try {
    response = await api("/staff/cases/" + reference, {
      method: "PATCH", headers: { ...jsonHeaders, ...bearer(token) }, body: JSON.stringify(result.data),
    });
  } catch {
    return { error: "Unable to save changes. Please try again." };
  }
  if (response.status === 401) redirect("/staff/sign-in");
  if (response.status === 409) {
    revalidatePath("/staff/cases/" + reference);
    return { error: "Another update changed this case. Review the latest details before saving." };
  }
  if (!response.ok) return { error: "Unable to save changes. Please try again." };
  revalidatePath("/staff/consultations");
  revalidatePath("/staff");
  revalidatePath("/staff/cases/" + reference);
  return { message: "Changes saved." };
}

export async function convertEnquiry(reference: string, _: ActionState, form: FormData): Promise<ActionState> {
  await requireRole("staff")
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  const result = conversionSchema.safeParse({
    version:Number(form.get("version")),
    clientId:form.get("clientId") ? Number(form.get("clientId")) : null,
    confirmIdentity:form.get("confirmIdentity") === "on" ? true : undefined,
    fullName:form.get("fullName") || undefined,
    email:form.get("email") || undefined,
    phone:form.get("phone") || undefined,
    createClient:form.get("createClient") === "on",
  });
  if (!result.success) return { error:"Confirm the identity and create or link a client." };
  const response=await api("/staff/cases/"+reference+"/convert",{method:"POST",headers:{...jsonHeaders,...bearer(token)},body:JSON.stringify(result.data)});
  if (response.status===401) redirect("/staff/sign-in");
  if (!response.ok) return { error:"Unable to convert this enquiry." };
  revalidatePath("/staff/consultations");
  revalidatePath("/staff");
  revalidatePath("/staff/cases-list");
  const converted=await response.json() as {caseId:number};
  redirect("/staff/cases-detail/"+converted.caseId);
}

export async function updateCaseDetails(caseId:number,_:ActionState,form:FormData):Promise<ActionState>{
  await requireRole("staff")
  const token = await getStaffToken();
  if(!token) redirect("/staff/sign-in");
  const result=caseUpdateDetailsSchema.safeParse({
    status:form.get("status"),originalDeadline:form.get("originalDeadline")||null,
    noticeDeadline:form.get("noticeDeadline")||null,nextAction:form.get("nextAction"),version:Number(form.get("version")),
  });
  if(!result.success) return {error:"Check the case status and deadlines."};
  const response=await api("/cases/"+caseId,{method:"PATCH",headers:{...jsonHeaders,...bearer(token)},body:JSON.stringify(result.data)});
  if(response.status===409) return {error:"This case changed. Reload it before saving."};
  if(!response.ok) return {error:"Unable to update the case."};
  revalidatePath("/staff/cases-detail/"+caseId);
  revalidatePath("/admin/cases/"+caseId);
  return {message:"Case details updated."};
}
