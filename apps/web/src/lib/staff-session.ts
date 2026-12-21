import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, bearer } from "./api";

export const staffCookie = "propexit_staff";
export const staffCookieSettings = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.STAFF_COOKIE_SECURE !== "false",
  path: "/staff",
};

export async function getStaffToken() {
  return (await cookies()).get(staffCookie)?.value;
}

export async function staffFetch(path: string, options: RequestInit = {}) {
  const token = await getStaffToken();
  if (!token) redirect("/staff/sign-in");
  let response: Response;
  try {
    response = await api("/staff" + path, { ...options, headers: { ...options.headers, ...bearer(token) } });
  } catch {
    throw new Error("The staff service is unavailable. Try again.");
  }
  if (response.status === 401) redirect("/staff/sign-in");
  return response;
}
