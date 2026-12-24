import { EditorialDetail, editorialMetadata } from "@/components/editorial";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return editorialMetadata("/articles/" + (await params).slug);
}
export default async function Article({ params }: Props) {
  return <EditorialDetail path={"/articles/" + (await params).slug} />;
}
