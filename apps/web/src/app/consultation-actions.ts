"use server";

import { consultationSchema } from "@propexit/contracts";
import { api, jsonHeaders } from "@/lib/api";

export interface SubmissionState {
  reference?: string;
  error?: string;
  fields?: Record<string, string>;
}

export async function submitConsultation(form: FormData): Promise<SubmissionState> {
  const fields = Object.fromEntries(
    [
      "requestId", "service", "fullName", "email", "phone", "property", "summary", "deadline",
      "propertyStage", "transactionStage", "paymentStatus", "instalmentDate", "noticeReceived", "noticeDeadline",
    ].map(name => [name, form.get(name) || undefined]),
  );
  const result = consultationSchema.safeParse({
    ...fields, privacyAcknowledged: form.get("privacyAcknowledged") === "on",
  });

  if (!result.success) {
    return {
      error: "Check the highlighted fields and try again.",
      fields: Object.fromEntries(result.error.issues.map(issue => [issue.path.join("."), issue.message])),
    };
  }

  try {
    const response = await api("/consultations", {
      method: "POST", headers: jsonHeaders, body: JSON.stringify(result.data),
    });
    if (response.status === 429) return { error: "Please wait a moment before trying again." };
    if (response.ok) {
      const { reference } = await response.json() as { reference: string };
      return { reference };
    }
  } catch {
    // A stable request ID lets the client retry an uncertain submission.
  }

  return { error: "We couldn’t send your request. Please try again shortly." };
}
