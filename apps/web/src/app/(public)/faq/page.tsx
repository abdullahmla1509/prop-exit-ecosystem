import type { Metadata } from "next";
import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { publicMetadata } from "@/lib/public-seo";

export const metadata: Metadata = publicMetadata({
  path: "/faq",
  title: "Frequently Asked Questions",
  description: "Answers about property consultations, developer notices, deadlines and combined concerns.",
});

const questions = [
  ["Can I ask about both a resale and a developer payment?", "Yes. Tell us about both issues and flag any payment or notice deadline so we can identify which needs attention first."],
  ["Can I request a purchase consultation before choosing a property?", "Yes. Tell us what stage you’re at and bring any proposed terms, payment schedule or deadlines you already have."],
  ["Can PropExit arrange a grace period?", "We can help you prepare a request and, where authorized, support follow-up. The developer decides whether to agree and what conditions apply."],
  ["Will submitting a request change my due date?", "Your existing obligations continue unless a change is formally agreed and takes effect. Seek timely help if a deadline is close."],
  ["What will I need to share?", "Start with the topic and key dates. Have any agreement, statement, notice or proposed terms ready. We’ll explain how to share copies if needed."],
];

export default function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="FAQs" title="Frequently asked questions" body="What to know before requesting a consultation." />
      <section className="section"><div className="shell prose">
        {questions.map(([question, answer]) => <details className="faq-item" key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </div></section>
      <ConsultationCta />
    </>
  );
}
