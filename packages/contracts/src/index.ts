import { z } from "zod";

export const serviceIds = ["sale-resale", "purchase", "grace-period", "payment-plan", "settlement", "unsure"] as const;
export type ServiceId = (typeof serviceIds)[number];
export const serviceLabels: Record<ServiceId, string> = {
  "sale-resale": "Sale or resale consultation",
  purchase: "Purchase consultation",
  "grace-period": "Developer grace period",
  "payment-plan": "Payment plan restructuring",
  settlement: "Settlement negotiation",
  unsure: "Initial consultation",
};

export const isTransaction = (service: ServiceId) => service === "sale-resale" || service === "purchase";
export const isPaymentSupport = (service: ServiceId) => !isTransaction(service) && service !== "unsure";

const field = (max: number) => z.string().trim().max(max);
export const consultationSchema = z.strictObject({
  requestId: z.uuid(),
  service: z.enum(serviceIds),
  fullName: field(120).min(2, "Enter your name."),
  email: field(254).pipe(z.email("Enter a valid email address.")),
  phone: field(35).optional(),
  property: field(160).optional(),
  summary: field(1000).optional(),
  deadline: z.iso.date().optional(),
  privacyAcknowledged: z.literal(true, "Acknowledge the privacy notice before submitting."),
  propertyStage: z.enum(["off-plan", "completed", "unsure"]).optional(),
  transactionStage: z.enum(["exploring", "reviewing", "committed", "other"]).optional(),
  paymentStatus: z.enum(["upcoming", "overdue", "unsure"]).optional(),
  instalmentDate: z.iso.date().optional(),
  noticeReceived: z.enum(["yes", "no", "unsure"]).optional(),
  noticeDeadline: z.iso.date().optional(),
}).superRefine((value, ctx) => {
  const issue = (path: keyof typeof value, message: string) =>
    ctx.addIssue({ code: "custom", path: [path], message });
  if (isTransaction(value.service)) {
    if (!value.propertyStage) issue("propertyStage", "Select the property stage.");
    if (!value.transactionStage) issue("transactionStage", "Select the transaction stage.");
  } else if (value.propertyStage || value.transactionStage) {
    issue("service", "Transaction details apply only to sale, resale or purchase consultations.");
  }
  if (isPaymentSupport(value.service)) {
    if (!value.paymentStatus) issue("paymentStatus", "Select the payment status.");
    if (!value.noticeReceived) issue("noticeReceived", "Select whether you received a notice.");
    if (value.noticeDeadline && value.noticeReceived !== "yes") {
      issue("noticeDeadline", "Provide a notice deadline only if you received a notice.");
    }
  } else if (value.paymentStatus || value.instalmentDate || value.noticeReceived || value.noticeDeadline) {
    issue("service", "Payment details apply only to developer payment support.");
  }
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
export const caseStatuses = ["received", "in-review", "consultation-arranged", "referred", "closed"] as const;
export const priorities = ["routine", "urgent"] as const;
export const caseUpdateSchema = z.strictObject({
  status: z.enum(caseStatuses),
  priority: z.enum(priorities),
  nextAction: field(500),
  version: z.number().int().min(1),
});
export const adminCaseUpdateSchema = z.strictObject({
  status: z.enum(caseStatuses),
  priority: z.enum(priorities),
  nextAction: field(500),
  assigneeAccountId: z.number().int().positive().nullable().optional(),
  version: z.number().int().min(1),
});
export const accountCreateSchema = z.strictObject({
  email: field(254).pipe(z.email()),
  fullName: field(120).min(2),
  password: z.string().min(16).max(72),
  role: z.enum(["admin", "staff"]),
});
export const accountUpdateSchema = z.strictObject({
  fullName: field(120).min(2).optional(),
  role: z.enum(["admin", "staff"]).optional(),
  active: z.boolean().optional(),
});
export const staffCredentialsSchema = z.strictObject({
  email: field(254).pipe(z.email()),
  password: z.string().min(1).max(200),
});
export const queueQuerySchema = z.object({
  q: field(100).optional(),
  service: z.enum(serviceIds).optional(),
  status: z.enum(caseStatuses).optional(),
  priority: z.enum(priorities).optional(),
  assigneeAccountId: z.coerce.number().int().positive().optional(),
  unassigned: z.coerce.boolean().optional(),
  page: z.coerce.number().int().min(1).max(10000).default(1),
});
export type QueueQuery = z.infer<typeof queueQuerySchema>;
export type CaseUpdate = z.infer<typeof caseUpdateSchema>;
export type AdminCaseUpdate = z.infer<typeof adminCaseUpdateSchema>;
export type CaseStatus = (typeof caseStatuses)[number];
export type Priority = (typeof priorities)[number];

export interface TriageCase {
  reference: string;
  service: ServiceId;
  fullName: string;
  email: string;
  phone: string | null;
  property: string | null;
  summary: string | null;
  deadline: string | null;
  instalmentDate: string | null;
  noticeDeadline: string | null;
  paymentStatus: ConsultationInput["paymentStatus"] | null;
  noticeReceived: ConsultationInput["noticeReceived"] | null;
  propertyStage: ConsultationInput["propertyStage"] | null;
  transactionStage: ConsultationInput["transactionStage"] | null;
  status: CaseStatus;
  priority: Priority;
  priorityReason: string | null;
  assignee: string | null;
  assigneeAccountId: number | null;
  legacyAssignee: string | null;
  convertedClientId: number | null;
  convertedCaseId: number | null;
  convertedAt: string | null;
  conversionStatus: "open" | "converted";
  nextAction: string;
  createdAt: string;
  version: number;
}

export interface TriageQueue {
  cases: TriageCase[];
  total: number;
  page: number;
  pageSize: number;
}

export const conversionSchema = z.strictObject({
  version: z.number().int().min(1),
  clientId: z.number().int().positive().nullable().optional(),
  confirmIdentity: z.literal(true),
  fullName: field(120).min(2).optional(),
  email: field(254).pipe(z.email()).optional(),
  phone: field(35).optional(),
  createClient: z.boolean(),
});
export type ConversionInput = z.infer<typeof conversionSchema>;
export const noteSchema = z.strictObject({ body: field(5000).min(1), version: z.number().int().min(1).optional() });
export const documentSchema = z.strictObject({
  category: field(60).min(1),
  filename: field(255).min(1),
  mimeType: z.enum(["application/pdf", "image/jpeg", "image/png"]),
  contentBase64: z.string().min(1).max(14000000),
});
export const followupSchema = z.strictObject({
  title: field(180).min(1),
  dueDate: z.iso.date().optional(),
  dueAt: z.string().datetime({ offset: true }).optional(),
  priority: z.enum(["routine", "high", "urgent"]),
  ownerAccountId: z.number().int().positive(),
  note: field(1000).optional(),
});
export const followupUpdateSchema = z.strictObject({
  status: z.enum(["open","completed","cancelled","rescheduled"]),
  dueDate: z.iso.date().optional(),
  dueAt: z.string().datetime({ offset: true }).optional(),
  version: z.number().int().min(1),
});
export const proposalSchema = z.strictObject({
  type: z.enum(["grace-period","revised-instalments","settlement"]),
  title: field(180).min(1),
  amount: z.number().nonnegative().optional(),
  proposedDate: z.iso.date().optional(),
  assumptions: field(5000).optional(),
  conditions: field(5000).optional(),
  terms: field(5000).optional(),
});
export const caseUpdateDetailsSchema = z.strictObject({
  status: z.enum(["open","in-progress","awaiting-client","awaiting-third-party","closed"]),
  originalDeadline: z.iso.date().nullable().optional(),
  noticeDeadline: z.iso.date().nullable().optional(),
  nextAction: field(500),
  version: z.number().int().min(1),
});

export * from "./editorial";
