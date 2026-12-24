import { adminFetch } from "@/lib/staff-session";
import { socialImagePath } from "@propexit/contracts";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (!socialImagePath.test("/editorial-images/" + name))
    return new Response(null, { status: 404 });
  const res = await adminFetch("/editorial/preview-images/" + name);
  return new Response(res.ok ? res.body : null, {
    status: res.status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
      "Content-Type": "image/jpeg",
    },
  });
}
