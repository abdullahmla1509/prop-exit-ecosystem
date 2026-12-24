import Service, { generateMetadata as serviceMetadata } from "../[slug]/page";
export const dynamic = "force-dynamic";
const params = Promise.resolve({ slug: "developer-grace-period" });
export function generateMetadata() {
  return serviceMetadata({ params });
}
export default function GracePeriod() {
  return <Service params={params} />;
}
