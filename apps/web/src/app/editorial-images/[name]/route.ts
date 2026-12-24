import { socialImagePath } from "@propexit/contracts";
import { api, bearer } from "@/lib/api";
import { getStaffToken,getWorkspaceIdentity } from "@/lib/staff-session";

export const dynamic = "force-dynamic";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const preview = new URL(request.url).searchParams.has("preview");
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  });
  const missing = () => new Response(null, { status: 404, headers });
  if (!socialImagePath.test("/editorial-images/" + name)) return missing();
  const token = preview ? await getStaffToken() : undefined;
  if (preview) {
    headers.set("X-Robots-Tag", "noindex");
    if (!token||(await getWorkspaceIdentity())?.role!=="admin") return missing();
  }
  try {
    const response = await api(
      "/editorial/" + (preview ? "preview-images/" : "images/") + name,
      { headers: token ? bearer(token) : {} },
    );
    if ([401, 403, 404].includes(response.status)) return missing();
    if (!response.ok) throw Error();
    headers.set("Content-Type", "image/jpeg");
    return new Response(response.body, { headers });
  } catch {
    headers.set("Retry-After", "60");
    return new Response(null, { status: 503, headers });
  }
}
