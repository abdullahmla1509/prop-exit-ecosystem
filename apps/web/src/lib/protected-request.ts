import { NextRequest, NextResponse } from "next/server";
import { editorialId, section, kindOf } from "@propexit/contracts";

const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};
function adminDestination(path: string) {
  const [, , area, key, record] = path.split("/");
  if (area === "editorial" && key) {
    if (section.safeParse(key).success) {
      if (!record) return "/admin/" + key;
      if (
        record === "create" ||
        (editorialId.safeParse(record).success && kindOf(record) === key)
      )
        return "/admin/" + key + "/" + record;
    }
    if (editorialId.safeParse(key).success)
      return "/admin/" + kindOf(key) + "/" + key;
  }
  if (area === "cases-list") return "/admin/cases";
  if (area === "cases-detail" && /^\d+$/.test(key))
    return "/admin/cases/" + key;
  if (area === "consultations" || area === "cases")
    return (
      "/admin/consultations" + (/^PX-[A-Z0-9]{20}$/.test(key) ? "/" + key : "")
    );
  return "/admin";
}
export async function protectedRequest(request: NextRequest) {
  const { pathname: path, searchParams } = request.nextUrl;
  if (path === "/staff/sign-in") return NextResponse.next();
  const read = ["GET", "HEAD"].includes(request.method);
  const media = path.startsWith("/admin/editorial-images/");
  const move = (destination: string, retain = false) => {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    url.search = "";
    if (retain)
      for (const key of [
        "page",
        "q",
        "priority",
        "service",
        "status",
        "unassigned",
        "assigneeAccountId",
      ]) {
        const value = searchParams.get(key);
        if (value && value.length <= 100) url.searchParams.set(key, value);
      }
    return NextResponse.redirect(url, { status: 307, headers: privateHeaders });
  };
  const reject = (status: number) =>
    new NextResponse(null, { status, headers: privateHeaders });
  const token = request.cookies.get("propexit_staff")?.value;
  const anonymous = () =>
    read && !media ? move("/staff/sign-in") : reject(401);
  if (!token) return anonymous();
  try {
    const base = process.env.API_INTERNAL_URL ?? "http://127.0.0.1:3101/v1";
    const res = await fetch(base + "/staff/me", {
      headers: { authorization: "Bearer " + token },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (res.status === 401) return anonymous();
    if (!res.ok) return reject(503);
    const { role } = await res.json();
    if (role === "admin" && path.startsWith("/staff")) {
      if (!read) return reject(403);
      const target =
        path === "/staff" && searchParams.size
          ? "/admin/consultations"
          : adminDestination(path);
      return move(target, true);
    }
    if (
      role !== "admin" &&
      (path.startsWith("/admin") || path.startsWith("/staff/editorial"))
    )
      return read && !media ? move("/staff") : reject(403);
    if (
      path === "/staff" &&
      read &&
      ["q", "page", "status", "service", "priority"].some((k) =>
        searchParams.has(k),
      )
    )
      return move("/staff/consultations", true);
    return NextResponse.next();
  } catch {
    return reject(503);
  }
}
