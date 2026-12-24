import Guide, {
  generateMetadata as guideMetadata,
} from "@/components/static-guide";
const params = Promise.resolve({
  slug: "property-purchase-consultation-checklist",
});
export function generateMetadata() {
  return guideMetadata({ params });
}
export default function Checklist() {
  return <Guide params={params} />;
}
