import { card } from "@/lib/card"; import { posts } from "@/lib/blog"; import { developer } from "@/config/site";
export const dynamic = "force-static"; export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: ["developer"] }, ...posts.map((p) => ({ slug: ["blog", p.slug] }))];
export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params, p = posts.find((x) => x.slug === slug[1]);
  return p ? card(p.title, `${p.kind}, ${p.minutes} min read`) : card(`${developer.name} built this shop`, developer.role);
}
