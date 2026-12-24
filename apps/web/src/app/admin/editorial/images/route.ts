import { socialImageLimit } from "@propexit/contracts";
import { api, bearer } from "@/lib/api";
import { getStaffToken, getWorkspaceIdentity } from "@/lib/staff-session";

export async function POST(request: Request) {
  const token = await getStaffToken();
  if (!token) return new Response(null, { status: 401 });
  if ((await getWorkspaceIdentity())?.role !== "admin")
    return new Response(null, { status: 403 });
  if (
    request.headers.get("content-type") !== "application/octet-stream" ||
    request.headers.get("x-editorial-upload") !== "image"
  )
    return new Response(null, { status: 400 });
  const size = Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size <= 0 || size > socialImageLimit)
    return new Response(null, { status: 413 });
  const res = await api("/editorial/images/upload", {
    method: "POST",
    headers: { ...bearer(token), "Content-Type": "application/octet-stream" },
    body: await request.arrayBuffer(),
  });
  return new Response(res.body, {
    status: res.status,
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Type": "application/json",
    },
  });
}
