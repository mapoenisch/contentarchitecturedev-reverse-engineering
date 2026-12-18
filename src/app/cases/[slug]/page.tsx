import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CasePage } from "@/components/case/CasePage";
import { CASE_PAGES } from "@/content/case-data";

interface CaseRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_PAGES.map(({ slug }) => ({ slug }));
}

async function findCase({ params }: CaseRouteProps) {
  const { slug } = await params;
  return CASE_PAGES.find((page) => page.slug === slug);
}

export async function generateMetadata(props: CaseRouteProps): Promise<Metadata> {
  const data = await findCase(props);
  return data ? { title: data.metaTitle, description: data.metaDescription } : {};
}

export default async function CaseRoute(props: CaseRouteProps) {
  const data = await findCase(props);
  if (!data) notFound();
  return <CasePage data={data} />;
}
