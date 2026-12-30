import type { ServiceId } from "@propexit/contracts";

type PublicService = Exclude<ServiceId, "unsure"> | "distress-deals" | "development" | "non-registration" | "delayed-handover" | "form-f-disputes";
interface Service {
  id: PublicService;
  slug: string;
  title: string;
  description: string;
  category: "Property consultations" | "Developer payment support" | "Development & Project Issues" | "Disputes & Settlements";
  details: string[];
}

export const services: Service[] = [
  {
    id: "sale-resale",
    slug: "sale-resale-consultation",
    title: "Sale & resale consultations",
    category: "Property consultations",
    description: "Understand your ownership position, outstanding commitments and what to confirm before a transfer.",
    details: [
      "Review ownership or contract documents and the status of outstanding developer instalments.",
      "Identify project-specific transfer restrictions, potential costs and milestones to confirm.",
      "Receive a practical checklist and understand where further professional support may be needed.",
    ],
  },
  {
    id: "purchase",
    slug: "off-plan-consultations",
    title: "Off-Plan Consultations",
    category: "Property consultations",
    description: "Review the proposed purchase terms, deposit and construction-linked instalments before you sign.",
    details: [
      "Review the terms and documents you have, even if you are early in the decision.",
      "Separate what is payable now from future instalments and milestone-based payments.",
      "Identify questions about signing, financing, registration or handover to confirm with the appropriate provider.",
    ],
  },
  {
    id: "distress-deals",
    slug: "distress-deal-consultations",
    title: "Distress Deal Consultations",
    category: "Property consultations",
    description: "Assess a time-sensitive off-plan resale or payment request in Dubai. Compare the amounts due, the time available and the steps each option involves.",
    details: [
      "Start with the nearest payment or response date. Tell us what changed and what you need to decide before then.",
      "Establish the original amount and due date from the agreement. Compare the statement with your receipts and weigh a payment request against a possible resale.",
      "List the records, approvals and timing to confirm for each route. Label any suggested change as a proposal and keep the existing schedule in view.",
      "Choose a question or proposal. We’ll seek your approval before any supported contact with the developer. Record any confirmed agreement separately, including when it takes effect.",
    ],
  },
  {
    id: "development",
    slug: "development-consultations",
    title: "Development Consultations",
    category: "Development & Project Issues",
    description: "Talk through a property development enquiry. Identify the project, its current stage and the decision you need to make.",
    details: [
      "The plot number or project name, location and any master development reference.",
      "The intended use or proposed change, including what differs from the current plan.",
      "Available site drawings, planning data and dated versions of any proposed plans.",
      "Evidence of ownership or authority to act for the owner, where relevant.",
      "Approvals, application references and correspondence, with any unanswered requests marked.",
      "The decision you need to make, your main unresolved question and any relevant date.",
    ],
  },
  {
    id: "non-registration",
    slug: "non-registration",
    title: "Non-Registration",
    category: "Development & Project Issues",
    description: "Review a missing registration certificate, an unclear application status or a mismatch in the records for your Dubai off-plan unit.",
    details: [
      "The signed sale and purchase agreement (SPA) and any amendments, with the relevant pages marked.",
      "Project name, building, unit number and any other unit identifiers shown in the SPA.",
      "Dated receipts for any payments relevant to your question.",
      "Any application reference, submission confirmation or provisional registration e-certificate.",
      "Written developer replies and notices, including when you received them.",
      "The exact detail you cannot confirm, any discrepancy and any deadline already stated in your records.",
    ],
  },
  {
    id: "delayed-handover",
    slug: "delayed-handover",
    title: "Delayed Handover",
    category: "Development & Project Issues",
    description: "Compare the handover date in your agreement with the latest project update and discuss how the delay affects your plans.",
    details: [
      "The signed sale and purchase agreement (SPA) and amendments. Mark the handover wording and any extension clauses.",
      "Your payment schedule, dated receipts and any statement showing amounts still outstanding.",
      "The project name or number, building and unit number, plus a dated copy of any project status result.",
      "Extension or completion notices. Record the sender, issue date, date received and any stated deadline.",
      "Correspondence about remaining handover requirements, inspection dates and proposed or confirmed appointments.",
      "Your main unanswered question and the next date that affects your plans.",
    ],
  },
  {
    id: "grace-period",
    slug: "developer-grace-period",
    title: "Developer grace periods",
    category: "Developer payment support",
    description: "Prepare a clear request for more time on an upcoming or overdue developer instalment.",
    details: [
      "Identify the exact amount, current deadline and date you can realistically propose.",
      "Prepare questions about partial payments, charges and later commitments.",
      "Review and retain the developer’s response. Check the original deadline while the request is pending.",
    ],
  },
  {
    id: "payment-plan",
    slug: "payment-plan-restructuring",
    title: "Payment plan restructuring",
    category: "Developer payment support",
    description: "Compare your current schedule with a proposal based on what you can realistically maintain.",
    details: [
      "Review the latest statement, amounts already paid, arrears and remaining instalments.",
      "Compare your current schedule and proposed dates, including effects on later milestones and charges.",
      "Identify the terms that would need written confirmation before a revised schedule takes effect.",
    ],
  },
  {
    id: "form-f-disputes",
    slug: "form-f-disputes",
    title: "Form F Disputes",
    category: "Disputes & Settlements",
    description: "Discuss a disagreement about a Form F sale agreement, such as a disputed deposit, transfer date or condition.",
    details: [
      "The signed electronic Form F and its contract number, plus all addenda and special conditions.",
      "The original transfer date and any extension requests. Mark which dates both parties agreed to and keep the written confirmation.",
      "Dated payment receipts, deposit acknowledgements, security cheque records and instructions about custody or release.",
      "Messages between the buyer, seller and broker, including notices, delivery dates, responses and any stated deadlines.",
      "Lender correspondence, valuation reports and financing decisions relevant to the condition in dispute.",
      "Transfer office confirmations, appointment records, clearance requests and evidence of the steps each party took.",
    ],
  },
  {
    id: "settlement",
    slug: "settlement-negotiation",
    title: "Settlement negotiations",
    category: "Developer payment support",
    description: "Clarify amounts or terms in dispute and prepare for an authorized developer discussion.",
    details: [
      "Organize the timeline, developer balance, notices and issues you want to resolve.",
      "Review a proposed resolution and specify who may communicate it after you approve.",
      "Review the developer’s response, conditions and any written outcome. Seek professional review where needed.",
    ],
  },
];

export const steps = [
  { title: "Tell us what you need", description: "Choose the consultation topic and share the key dates or documents you have." },
  { title: "Review the position", description: "Discuss the terms, costs and deadlines, then agree which questions to verify first." },
  { title: "Agree the next step", description: "Receive a practical checklist, prepare a developer proposal or discuss an appropriate referral." },
];

export const guides = [
  {
    slug: "sale-resale-consultation-checklist",
    category: "Property decisions",
    title: "What to check before a sale or resale",
    intro: "Start with your ownership or contract records and identify the amounts or restrictions that may affect a transfer.",
    points: [
      "Gather the signed agreement, amendments and evidence of your interest in the property.",
      "Request up-to-date balances for instalments, financing or charges that may affect the transaction.",
      "Ask the relevant professional or developer what consents, documents and steps apply to your case.",
    ],
  },
  {
    slug: "property-purchase-consultation-checklist",
    category: "Property decisions",
    title: "What to review before a purchase",
    intro: "Bring the written terms or reservation document and any payment schedule you have.",
    points: [
      "Identify what is due upfront, the next instalment and the reservation or signing deadline.",
      "Confirm the amounts excluded from any quoted price and what happens if financing or approvals are delayed.",
      "Ask who is authorized to receive funds and what documents you will receive before committing.",
    ],
  },
  {
    slug: "revise-developer-payment-plan",
    category: "Developer payments",
    title: "What a revised payment proposal should include",
    intro: "Put the current and proposed schedules side by side using your latest statement.",
    points: [
      "Record what has been paid, what is overdue and what would be deferred.",
      "Compare the effect on later instalments and identify any figures that need confirmation.",
      "Ask for written terms and clarify any conditions before treating a new schedule as effective.",
    ],
  },
  {
    slug: "developer-payment-notice-checklist",
    category: "Developer payments",
    title: "What to check in a developer payment notice",
    intro: "Record when the notice arrived and what deadline or action it states.",
    points: [
      "Keep the complete notice and any delivery record.",
      "Compare the amount to the latest statement and note any differences.",
      "If a formal deadline is close, seek prompt professional advice. A consultation does not change that deadline.",
    ],
  },
];

export const deadlineNote = "A consultation or request to your developer does not pause a payment or notice deadline.";
