import { services } from "./content";

function detail(id: (typeof services)[number]["id"], label?: string) {
  const record = services.find(service => service.id === id);
  if (!record) throw new Error("Missing service detail for " + id);
  return { id, label: label ?? record.title, summary: record.description, href: "/services/" + record.slug };
}

// Card IDs also serve as legacy directory anchors.
export const catalogue = [
  {
    id: "property",
    label: "Property Consultations",
    description: "Review a proposed purchase or resale, especially when a payment or transfer date is close.",
    items: [
      detail("purchase"),
      detail("sale-resale", "Resale Consultations"),
      detail("distress-deals"),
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
      detail("development"),
      detail("non-registration"),
      detail("delayed-handover"),
    ],
  },
  {
    id: "disputes",
    label: "Disputes & Settlements",
    description: "Identify where the parties disagree and what you would like to resolve.",
    items: [
      detail("form-f-disputes"),
      detail("settlement", "Settlement Discussions"),
    ],
  },
];

export type CatalogueItem = (typeof catalogue)[number]["items"][number];
