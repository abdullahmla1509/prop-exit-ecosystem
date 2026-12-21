import type { ConsultationInput, Priority } from "@propexit/contracts";

function dubaiDate(utcTime: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" }).format(utcTime);
}

export function initialPriority(input: ConsultationInput, now = Date.now()): {
  priority: Priority;
  reason: string | null;
} {
  if (input.noticeReceived === "yes") return { priority: "urgent", reason: "Formal notice reported" };
  if (input.paymentStatus === "overdue") return { priority: "urgent", reason: "Overdue instalment reported" };
  const cutoff = dubaiDate(now + 3 * 86_400_000);
  const dates = [input.deadline, input.instalmentDate, input.noticeDeadline];
  if (dates.some(date => date && date <= cutoff)) {
    return { priority: "urgent", reason: "A reported deadline is due within three days or has passed" };
  }
  return { priority: "routine", reason: null };
}
