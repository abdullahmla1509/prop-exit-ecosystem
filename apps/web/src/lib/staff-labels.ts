import type { CaseStatus } from "@propexit/contracts";

export const statusLabels: Record<CaseStatus, string> = {
  received: "Received",
  "in-review": "In review",
  "consultation-arranged": "Consultation arranged",
  referred: "Referred",
  closed: "Closed",
};
