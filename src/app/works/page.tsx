import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Eyebrow, PageTitle } from "@/components/ui/Typography";
import { WorksGrid } from "@/components/works/WorksGrid";
import { works } from "@/content/works";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Commercial campaigns, brand films, and event highlights by Very Rare Films.",
};

export default function WorksPage() {
  return (
    <>
      <main>
        {/* Full-bleed: the grid spans the viewport with the same 8px gutter as
            between tiles; the heading lines up with the header's edge padding. */}
        <div className="pt-40 pb-35">
          <div className="px-6 pb-12 lg:px-8">
            <Eyebrow>Portfolio Archive</Eyebrow>
            <PageTitle className="mt-3 tracking-heading-md">All Works</PageTitle>
          </div>

          <section aria-label="All works" className="px-2">
            <WorksGrid works={works} />
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
