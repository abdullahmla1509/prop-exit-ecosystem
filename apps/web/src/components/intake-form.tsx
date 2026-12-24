"use client";

import { useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { isPaymentSupport, isTransaction, serviceIds, serviceLabels, type ServiceId } from "@propexit/contracts";
import type { SubmissionState } from "@/app/consultation-actions";
import { deadlineNote } from "@/lib/content";

export function IntakeForm({
  initialService,
  initialRequestId,
  submittedReference,
  formError,
}: {
  initialService: ServiceId;
  initialRequestId: string;
  submittedReference?: string;
  formError?: string;
}) {
  const [service, setService] = useState(initialService);
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState<SubmissionState>({});
  const [pending, startTransition] = useTransition();
  const requestId = useRef(initialRequestId);
  const response = useRef<HTMLDivElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.set("requestId", requestId.current);
    startTransition(async () => {
      try {
        const response = await fetch("/consultation-submit", {
          method: "POST",
          body: data,
          headers: { accept: "application/json" },
          cache: "no-store",
        });
        const next = await response.json() as SubmissionState;
        setResult(next);
      } catch {
        setResult({ error: "We couldn’t send your request. Please try again." });
      }
      requestAnimationFrame(() => response.current?.focus());
    });
  }

  const errorFor = (name: string) => result.fields?.[name];
  const attributes = (name: string) => ({
    name, id: name, "aria-invalid": Boolean(errorFor(name)),
    "aria-describedby": errorFor(name) ? name + "-error" : undefined,
  });
  const field = (name: string, label: string, input: ReactNode, wide = false) => (
    <label htmlFor={name} className={"field" + (wide ? " field--wide" : "")}>
      {label}{input}{errorFor(name) && <span id={name + "-error"} className="field-error">{errorFor(name)}</span>}
    </label>
  );
  const options = (values: [string, string][]) => <>
    <option value="">Choose an option</option>
    {values.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
  </>;

  const confirmedReference = result.reference || submittedReference;
  if (confirmedReference) return (
    <div className="form-card success-card" ref={response} tabIndex={-1} role="status">
      <CircleCheck size={38} strokeWidth={1.55} />
      <h2>Request received.</h2>
      <p>Your reference is <span className="ref">{confirmedReference}</span>. Keep it for follow-up.</p>
      {isPaymentSupport(service) && <p className="notice">{deadlineNote}</p>}
      <Link className="button button--nav" href="/services">Explore services <ArrowRight size={17} /></Link>
    </div>
  );

  return (
    <form className="form-card" id="request" method="post" action="/consultation-submit" onSubmit={submit} aria-busy={pending}>
      <input type="hidden" name="requestId" value={requestId.current} />
      <h2>Your consultation request</h2>
      <p>During local and staging testing, use sample details.</p>
      {result.error && <div ref={response} tabIndex={-1} role="alert" className="form-error">{result.error}</div>}
      {formError && !result.error && <div ref={response} tabIndex={-1} role="alert" className="form-error">
        {formError === "check-fields" ? "Check the highlighted fields and try again." : "We couldn’t send your request. Please try again shortly."}
      </div>}
      <div className="form-grid">
        {field("service", "What would you like help with?", <select {...attributes("service")} value={service}
          onChange={event => { setService(event.currentTarget.value as ServiceId); setNotice(""); setResult({}); }}>
          {serviceIds.map(id => <option key={id} value={id}>{serviceLabels[id]}</option>)}
        </select>, true)}
        {field("fullName", "Full name", <input {...attributes("fullName")} autoComplete="name" required minLength={2} maxLength={120} />)}
        {field("email", "Email address", <input {...attributes("email")} type="email" autoComplete="email" required maxLength={254} />)}
        {field("phone", "Phone number (optional)", <input {...attributes("phone")} type="tel" autoComplete="tel" maxLength={35} />)}
        {field("property", "Property, development or area (optional)", <input {...attributes("property")} maxLength={160} />)}
        {isTransaction(service) && <>
          {field("propertyStage", "Property stage", <select {...attributes("propertyStage")} required>{options([
            ["off-plan", "Off-plan"], ["completed", "Completed"], ["unsure", "Unsure"],
          ])}</select>)}
          {field("transactionStage", "Where are you in the process?", <select {...attributes("transactionStage")} required>{options([
            ["exploring", "Exploring options"], ["reviewing", "Reviewing terms"], ["committed", "Already committed"], ["other", "Other"],
          ])}</select>)}
        </>}
        {isPaymentSupport(service) && <>
          {field("paymentStatus", "Payment status", <select {...attributes("paymentStatus")} required>{options([
            ["upcoming", "Upcoming"], ["overdue", "Overdue"], ["unsure", "Unsure"],
          ])}</select>)}
          {field("instalmentDate", "Next instalment date (optional)", <input {...attributes("instalmentDate")} type="date" />)}
          {field("noticeReceived", "Have you received a formal notice?", <select {...attributes("noticeReceived")} required
            value={notice} onChange={event => setNotice(event.currentTarget.value)}>{options([
              ["yes", "Yes"], ["no", "No"], ["unsure", "Unsure"],
            ])}</select>)}
          {notice === "yes" && field("noticeDeadline", "Deadline shown on notice (optional)", <input {...attributes("noticeDeadline")} type="date" />)}
          <p className="notice field--wide">{deadlineNote}</p>
        </>}
        {field("deadline", "Other important deadline (optional)", <input {...attributes("deadline")} type="date" />)}
        {field("summary", "Brief summary (optional)", <>
          <textarea {...attributes("summary")} maxLength={1000} rows={4} />
          <small>Keep identity numbers, bank details and documents out of this form.</small>
        </>, true)}
        <div className="field--wide">
          <label className="checkbox">
            <input {...attributes("privacyAcknowledged")} type="checkbox" required />
            <span>I have read the <Link href="/privacy" target="_blank" rel="noreferrer">pilot privacy notice</Link>.</span>
          </label>
          {errorFor("privacyAcknowledged") && <p id="privacyAcknowledged-error" className="field-error">{errorFor("privacyAcknowledged")}</p>}
        </div>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>
        {pending ? "Sending request…" : "Send consultation request"}{pending ? <LoaderCircle size={17} /> : <ArrowRight size={17} />}
      </button></div>
    </form>
  );
}
