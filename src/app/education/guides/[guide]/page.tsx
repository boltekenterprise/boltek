import { redirect } from "next/navigation";

export default async function GuideRedirect({
  params,
}: {
  params: Promise<{ guide: string }>;
}) {
  const { guide } = await params;
  redirect(`/education/blogs/${guide}`);
}
