import { Send } from "lucide-react";
import Link from "next/link";

export default function Hero({
  image,
  bgColor = "bg-transparent",
  textColor = "text-white",
  headline = [],
  headlineLines = [],
  title = "",
  description = "",
  buttonText = "Subscribe",
  buttonHref,
}) {
  const lines = headline && headline.length > 0 ? headline : headlineLines;

  return (
    <section
      className={`relative w-full min-h-[360px] md:min-h-[460px] lg:min-h-[580px] flex items-center overflow-hidden ${bgColor}`}
    >
      {image && (
        <div className="hero-img absolute inset-0 -z-0">
          <img
            className="w-full h-full object-cover"
            src={image}
            alt={typeof title === "string" && title ? title : "Hero background"}
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />
        </div>
      )}

      <div
        className={`hero-text relative z-10 flex flex-col justify-center px-4 sm:px-6 lg:px-12 py-8 md:py-12 lg:py-16 gap-3 md:gap-6 lg:gap-8 ${textColor}`}
      >
        {lines && lines.length > 0 ? (
          <strong className="max-w-3xl text-left text-2xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {lines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </strong>
        ) : title ? (
          <strong className="max-w-3xl text-left text-2xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {title}
          </strong>
        ) : null}

        {description && (
          <p className="text-xs md:text-base lg:text-lg max-w-2/3 md:max-w-lg line-clamp-3 md:line-clamp-none lg:max-w-2xl">
            {description}
          </p>
        )}

        {buttonText && (
          <div>
            {buttonHref ? (
              <Link
                href={buttonHref}
                className="flex items-center gap-1 w-fit px-3 py-1.5 md:px-4 md:py-2 lg:px-6 lg:py-3 rounded-md bg-primary text-white font-semibold text-xs md:text-base lg:text-xl cursor-pointer hover:bg-primary-hover transition-colors"
              >
                {buttonText} <Send className="w-3 h-3 md:w-5 md:h-5" />
              </Link>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-1 w-fit px-3 py-1.5 md:px-4 md:py-2 lg:px-6 lg:py-3 rounded-md border border-none bg-primary text-white font-semibold text-xs md:text-base lg:text-xl cursor-pointer hover:bg-primary-hover transition-colors"
              >
                {buttonText} <Send className="w-3 h-3 md:w-5 md:h-5" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}