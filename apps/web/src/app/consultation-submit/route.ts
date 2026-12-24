import { NextRequest, NextResponse } from "next/server";
import { consultationSchema } from "@propexit/contracts";
import { api, jsonHeaders } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const fields = Object.fromEntries(
    [
      "requestId","service","fullName","email","phone","property","summary","deadline",
      "propertyStage","transactionStage","paymentStatus","instalmentDate","noticeReceived","noticeDeadline",
    ].map(name => [name, form.get(name) || undefined]),
  );
  const result = consultationSchema.safeParse({
    ...fields,
    privacyAcknowledged: form.get("privacyAcknowledged") === "on",
  });

  if (!result.success) {
    if (request.headers.get("accept")?.includes("application/json")) {
      return NextResponse.json({
        error: "Check the highlighted fields and try again.",
        fields: Object.fromEntries(result.error.issues.map(issue => [issue.path.join("."), issue.message])),
      }, { status: 400, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.redirect(new URL("/consultation?formError=check-fields", request.url), 303);
  }

  let reference: string | undefined;
  try {
    const response = await api("/consultations", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(result.data),
    });
    if (response.ok) {
      const body = await response.json() as { reference?: string };
      reference = body.reference;
    }
  } catch {
    // The stable request ID permits a safe retry.
  }

  if (!reference) {
    if (request.headers.get("accept")?.includes("application/json")) {
      return NextResponse.json({
        error: "We couldn’t send your request. Please try again shortly.",
      }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.redirect(new URL("/consultation?formError=send-failed", request.url), 303);
  }

  if (request.headers.get("accept")?.includes("application/json")) {
    return NextResponse.json({ reference }, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }
  return NextResponse.redirect(new URL(`/consultation?submitted=1&reference=${encodeURIComponent(reference)}`, request.url), 303);
}
