import blogData from "@/data/blogData.json";
import Hero from "@/components/Hero";
import LatestSection from "@/components/home/LatestSection";
import NewTechSection from "@/components/home/NewTechSection";
import CategorySection from "@/components/home/CategorySection";
import TestimonialSection from "@/components/home/TestimonialSection";

export default function Home() {
  return (
    <>
      <Hero
        image={blogData.hero.backgroundImage}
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
