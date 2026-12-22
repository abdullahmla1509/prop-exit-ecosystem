import { NextResponse } from "next/server";
import { workspaceFetch } from "@/lib/staff-session";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; documentId: string }> },
) {
  const { id, documentId } = await params;
  const response = await workspaceFetch(`/cases/${id}/documents/${documentId}`);
  if (!response.ok) return NextResponse.json({ error: "Document unavailable." }, { status: response.status });
  const bytes = await response.arrayBuffer();
  const headers = new Headers({
    "Content-Type": response.headers.get("content-type") || "application/octet-stream",
    "Cache-Control": "private, no-store",
  });
  return new NextResponse(bytes, { status: 200, headers });
}
