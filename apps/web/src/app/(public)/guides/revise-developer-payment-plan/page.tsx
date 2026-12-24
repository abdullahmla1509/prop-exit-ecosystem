import Guide, {
  generateMetadata as guideMetadata,
} from "@/components/static-guide";
const params = Promise.resolve({ slug: "revise-developer-payment-plan" });
export function generateMetadata() {
  return guideMetadata({ params });
}
export default function Checklist() {
  return <Guide params={params} />;
}
