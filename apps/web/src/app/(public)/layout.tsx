import { Footer, Header } from "@/components/brand";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <><Header /><main id="main">{children}</main><Footer /></>;
}
