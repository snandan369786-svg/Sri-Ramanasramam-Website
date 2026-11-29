import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/content/Blocks";
import { PageBody, PageHero } from "@/components/layout/PageShell";
import { SectionCards } from "@/components/content/SectionCards";
import { special } from "@/components/special";
import { sections } from "@/content/nav";
import { allRoutes, getPage, navEntry, plainText, readingMinutes, titleFor } from "@/lib/content";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return allRoutes()
    .filter((r) => r !== "/")
    .map((r) => ({ slug: r.slice(1).split("/") }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = "/" + (await params).slug.join("/");
  const page = getPage(route);
  if (!page) return {};
  const nav = navEntry(route);
  const description = nav?.blurb ?? (page.description || plainText(page).slice(0, 160));
  return {
    title: titleFor(route),
    description,
    alternates: { canonical: route },
    openGraph: { title: titleFor(route), description, url: route },
  };
}

export default async function ContentPage({ params }: Props) {
  const route = "/" + (await params).slug.join("/");
  const page = getPage(route);
  if (!page) notFound();

  const nav = navEntry(route);
  const title = titleFor(route);
  const Special = special[route];
  const isLanding = sections.some((s) => s.href === route);

  return (
    <>
      <PageHero route={route} title={title} blurb={nav?.blurb} minutes={Special ? undefined : readingMinutes(page)} />
      <PageBody route={route} wide={!!Special?.wide}>
        {Special ? <Special.Component page={page} /> : <Blocks blocks={page.blocks} />}
        {isLanding && <SectionCards route={route} />}
      </PageBody>
    </>
  );
}
