import type { Metadata } from "next";
import { publicMetadata } from "@/lib/public-seo";
import { ConsultationCta, PageIntro } from "@/components/service-ui";

export const metadata: Metadata = publicMetadata({
  path: "/about",
  title: "About PropExit",
  description: "Learn how PropExit supports private Dubai property consultations and developer payment decisions.",
});

export default function About() {
  return (
    <>
      <PageIntro eyebrow="About PropExit" title="Your Property. Your Next Move."
        body="PropExit helps clients understand the practical steps in a Dubai property sale, resale or purchase." />
      <section className="section"><article className="shell prose">
        <h2>How we help</h2>
        <p>We also help clients facing off-plan payment difficulties prepare for discussions about more time, revised instalments or settlement.</p>
        <p>Before further work, we’ll tell you who provides the service, what they will do and what authority is needed.</p>
      </article></section>
      <ConsultationCta />
    </>
  );
}
