import blogData from "@/data/blogData.json";
import Hero from "@/components/hero";
import LatestSection from "@/components/latestSection";
import NewTechSection from "@/components/newTech";
import CategorySection from "@/components/category";
import TestimonialSection from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=983&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        headline={blogData.hero.headline}
        description={blogData.hero.description}
        buttonText={blogData.hero.ctaText || "Subscribe"}
      />

      <LatestSection
        data={blogData.latestPost}
        trending={blogData.trendingBlogs}
      />

      <NewTechSection data={blogData.newTechnology} />

      <CategorySection data={blogData.categories} />

      <TestimonialSection data={blogData.testimonials} />

      <NewTechSection data={blogData.newTechnologyRow2} />
    </>
  );
}
