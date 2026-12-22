"use server";

import { caseUpdateSchema, staffCredentialsSchema } from "@propexit/contracts";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { api, jsonHeaders, bearer } from "@/lib/api";
import { getStaffToken, staffCookie, staffCookieSettings } from "@/lib/staff-session";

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
  revalidatePath("/staff");
  revalidatePath("/staff/cases/" + reference);
  return { message: "Changes saved." };
}
