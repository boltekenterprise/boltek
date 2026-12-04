import { redirect } from "next/navigation";

export default async function ArticleRedirect({
  params,
}: {
  params: Promise<{ post: string }>;
}) {
  const { post } = await params;
  redirect(`/education/blogs/${post}`);
}
