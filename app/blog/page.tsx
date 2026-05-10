import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { articles } from "@/lib/blog";

export const metadata = buildMetadata(
  "Lingerie & Bra Fitting Blog — Karnation Twin Falls",
  "Expert bra fitting and lingerie advice from Karnation Intimate Apparel in Twin Falls, ID. Articles on sizing, post-mastectomy fitting, bridal, and extended sizes.",
  "/blog"
);

export default function BlogPage() {
  return (
    <>
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h1 className="font-heading text-4xl font-bold mb-3">
            Fitting Advice from Twin Falls&apos; Bra Experts
          </h1>
          <p className="text-white/85 text-lg">
            30 years of expertise, condensed into articles you can actually use.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-champagne rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="font-heading text-xl font-semibold text-brand mb-2">
                <Link href={`/blog/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h2>
              <p className="text-text-muted text-sm leading-relaxed mb-4">{article.excerpt}</p>
              <Link
                href={`/blog/${article.slug}`}
                className="text-brand text-sm font-semibold hover:underline"
              >
                Read article →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
