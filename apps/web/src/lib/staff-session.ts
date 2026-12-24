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

export async function getWorkspaceIdentity() {
  const token = await getStaffToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString("utf8")) as {
      sub: string; role: "admin" | "staff"; name: string; email: string;
    };
    return payload;
  } catch {
    return null;
  }
}

export async function staffFetch(path: string, options: RequestInit = {}) {
  return authenticatedFetch("/staff"+path,options);
}
export async function authenticatedFetch(path:string,options:RequestInit={}){
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  let response: Response;
  try {
    response = await api(path, { ...options, headers: { ...options.headers, ...bearer(token) } });
  } catch {
    throw new Error("The staff service is unavailable. Try again.");
  }
  if (response.status === 401) redirect("/staff/sign-in");
  return response;
}

export async function workspaceFetch(path: string, options: RequestInit = {}) {
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  try {
    const response = await api(path, { ...options, headers: { ...options.headers, ...bearer(token) } });
    if (response.status === 401) redirect("/staff/sign-in");
    if (response.status === 403) redirect("/staff");
    return response;
  } catch {
    throw new Error("The workspace service is unavailable. Try again.");
  }
}
