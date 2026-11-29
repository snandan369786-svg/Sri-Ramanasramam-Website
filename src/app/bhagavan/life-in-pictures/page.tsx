import type { Metadata } from "next";
import { PageHero, PrevNext } from "@/components/layout/PageShell";
import { LifeInPictures } from "@/components/special/LifeInPictures";

const route = "/bhagavan/life-in-pictures";

export const metadata: Metadata = {
  title: "Life in Pictures",
  description: "The life of Bhagavan Sri Ramana Maharshi, 1879–1950, as a pictorial timeline.",
  alternates: { canonical: route },
};

export default function Page() {
  return (
    <>
      <PageHero
        route={route}
        title="Life in Pictures"
        blurb="Bhagavan’s life from 1879 to 1950, told in photographs"
        image="/media/portraits/ramana-seated.jpg"
      />
      <LifeInPictures />
      <div className="container-page max-w-4xl">
        <PrevNext route={route} />
      </div>
    </>
  );
}
