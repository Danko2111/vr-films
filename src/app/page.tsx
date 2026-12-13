import { Hero } from "@/components/home/Hero";
import { TestimonialsScroller } from "@/components/home/TestimonialsScroller";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FeaturedWork } from "@/components/works/FeaturedWork";
import { featuredWorks } from "@/content/works";
import { testimonials } from "@/content/testimonials";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <section id="featured-work" aria-label="Featured work" className="grid grid-cols-1 md:grid-cols-2">
          {featuredWorks.map((work) => (
            <FeaturedWork key={work.slug} work={work} />
          ))}
        </section>
        <TestimonialsScroller testimonials={testimonials} />
      </main>
      <SiteFooter />
    </>
  );
}
