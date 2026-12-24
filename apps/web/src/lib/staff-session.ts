import { cache } from "react";
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, bearer } from "./api";

export const staffCookie = "propexit_staff";
export const staffCookieSettings = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.STAFF_COOKIE_SECURE !== "false",
  path: "/",
};

export async function getStaffToken() {
  return (await cookies()).get(staffCookie)?.value;
}

export const getWorkspaceIdentity = cache(async () => {
  const token = await getStaffToken();
  if (!token) return null;
  const response = await api("/staff/me", { headers: bearer(token) });
  if (response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw Error("Account verification unavailable");
  return (await response.json()) as {
    sub: string;
    role: "admin" | "staff";
    name: string;
    email: string;
  };
});
export async function requireRole(role: "admin" | "staff") {
  const identity = await getWorkspaceIdentity();
  if (!identity) redirect("/staff/sign-in");
  if (identity.role !== role)
    redirect(identity.role === "admin" ? "/admin" : "/staff");
  return identity;
}
export async function adminFetch(path: string, options: RequestInit = {}) {
  await requireRole("admin");
  return authenticatedFetch(path, options);
}

export async function staffFetch(path: string, options: RequestInit = {}) {
  await requireRole("staff");
  return authenticatedFetch("/staff" + path, options);
}
export async function authenticatedFetch(
  path: string,
  options: RequestInit = {},
) {
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  let response: Response;
  try {
    response = await api(path, {
      ...options,
      headers: { ...options.headers, ...bearer(token) },
    });
  } catch {
    throw new Error("The staff service is unavailable. Try again.");
  }
  if (response.status === 401) redirect("/staff/sign-in");
  return response;
}

export async function workspaceFetch(path: string, options: RequestInit = {}) {
  const response = await authenticatedFetch(path, options);
  if (response.status === 403) redirect("/staff");
  return response;
}
