import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, PageTitle } from "@/components/ui/Typography";
import { WorksGrid } from "@/components/works/WorksGrid";
import { works } from "@/content/works";

export const metadata: Metadata = {
  title: "Works",
  description: "Commercial campaigns, brand films, and event highlights by Very Rare Films.",
};

export default function WorksPage() {
  return (
    <>
      <main>
        <Container className="pt-40 pb-15">
          <Eyebrow>Portfolio Archive</Eyebrow>
          <PageTitle className="mt-3">All Works</PageTitle>
        </Container>

        <Container as="section" aria-label="All works" className="pb-35">
          <WorksGrid works={works} />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
