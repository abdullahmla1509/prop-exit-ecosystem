import { services } from "./content";

function detail(id: (typeof services)[number]["id"], label: string, summary?: string) {
  const record = services.find(service => service.id === id);
  if (!record) throw new Error("Missing service detail for " + id);
  return { kind: "detail" as const, id, label, summary: summary ?? record.description, href: "/services/" + record.slug };
}

function enquiry<const T extends string>(id: T, label: string, summary: string) {
  return { kind: "enquiry" as const, id, label, summary, href: "/services#" + id };
}

// Keep card IDs stable when a consultation gains its own detail page.
export const catalogue = [
  {
    id: "property",
    label: "Property Consultations",
    description: "Review a proposed purchase or resale, especially when a payment or transfer date is close.",
    items: [
      detail("purchase", "Off-Plan Consultations", "Review the proposed purchase terms, deposit and construction-linked instalments before you sign."),
      detail("sale-resale", "Resale Consultations"),
      enquiry("distress-deals", "Distress Deal Consultations", "Assess a time-sensitive sale or purchase when financial pressure limits your options. Discuss the amounts due and the time available."),
    ],
  },
  {
    id: "developer-payments",
    label: "Developer Payment Support",
    description: "Prepare a request to change one payment date or revise several instalments. The developer decides whether to agree.",
    items: [
      detail("payment-plan", "Payment Rescheduling"),
      detail("grace-period", "Developer Grace Periods"),
    ],
  },
  {
    id: "project-issues",
    label: "Development & Project Issues",
    description: "Discuss a property development, a missing registration record or a change to your handover date.",
    items: [
      enquiry("development", "Development Consultations", "Talk through a property development enquiry. Identify the project, its current stage and the decision you need to make."),
      enquiry("non-registration", "Non-Registration", "If you have no confirmation of registration, discuss what you submitted and any replies or reference numbers you received."),
      enquiry("delayed-handover", "Delayed Handover", "Compare the handover date in your agreement with the latest project update and discuss how the delay affects your plans."),
    ],
  },
  {
    id: "disputes",
    label: "Disputes & Settlements",
    description: "Identify where the parties disagree and what you would like to resolve.",
    items: [
      enquiry("form-f-disputes", "Form F Disputes", "Discuss a disagreement about a Form F sale agreement, such as a disputed deposit, transfer date or condition."),
      detail("settlement", "Settlement Discussions"),
    ],
  },
];

export type CatalogueItem = (typeof catalogue)[number]["items"][number];
