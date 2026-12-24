import { EditorialDetail, editorialMetadata } from "@/components/editorial";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return editorialMetadata("/guides/" + (await params).slug);
}
export default async function PublishedGuide({ params }: Props) {
  return <EditorialDetail path={"/guides/" + (await params).slug} />;
}
