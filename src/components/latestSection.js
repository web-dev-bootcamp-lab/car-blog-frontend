import Link from "next/link";
import blogData from "@/data/blogData.json";

export default async function LatestSection({
  data,
  trending = blogData.trendingBlogs,
}) {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 my-8 md:my-14 lg:my-20">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article id={data.id} className="flex flex-col lg:col-span-7">
          <h2 className="text-lg md:text-2xl lg:text-2xl font-bold text-[#000000] mb-4">
            Latest
          </h2>

          <div>
            <Link
              href={data.slug}
              className="mb-4 block overflow-hidden rounded-lg group"
            >
              <img
                className="w-full h-auto rounded-lg object-cover group-hover:scale-105 transition-transform duration-300"
                src={data.image}
                alt={data.title}
              />
            </Link>

            <div className="text-sm text-gray-600 mb-2">
              By <span className="text-[#FF6666]">{data.author}</span>
              <span className="mx-2">|</span>
              <span>{data.date}</span>
            </div>

            <div className="mb-2">
              <Link href={data.slug}>
                <h2 className="font-bold text-lg md:text-2xl lg:text-2xl hover:text-primary transition-colors">
                  {data.title}
                </h2>
              </Link>
            </div>

            <div className="mb-4 md:mb-6">
              <p className="leading-relaxed text-sm md:text-xl lg:text-2xl line-clamp-4 md:line-clamp-none">
                {data.excerpt}
              </p>
            </div>

            <div>
              <Link
                href={data.slug}
                className="flex items-center gap-1 w-fit px-4 py-2 md:px-12 md:py-3 rounded-md md:rounded-lg bg-primary text-white font-semibold text-sm md:text-xl cursor-pointer hover:bg-primary-hover transition-colors"
              >
                Read More
              </Link>
            </div>
          </div>
        </article>

        <article className="lg:col-span-5 flex-col hidden lg:flex">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg md:text-2xl lg:text-2xl font-bold text-[#000000]">
              Trending Blog
            </h2>
            <Link
              href={"/blog"}
              className="font-semibold text-sm hover:text-primary transition-colors"
            >
              See All
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {trending?.map((item) => (
              <Link
                key={item.id}
                href={item.slug}
                className={`group block p-4 rounded-lg transition-colors ${
                  item.isHighlighted
                    ? "bg-card-light hover:bg-primary hover:text-white"
                    : "hover:bg-primary hover:text-white"
                }`}
              >
                <div className="text-sm text-gray-600 mb-1 group-hover:text-white">
                  By{" "}
                  <span className="text-primary-hover group-hover:text-white">
                    {item.author}
                  </span>
                  <span className="mx-2">|</span>
                  <span className="group-hover:text-white">{item.date}</span>
                </div>
                <h3 className="font-bold text-base md:text-lg lg:text-xl group-hover:text-white leading-snug">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
