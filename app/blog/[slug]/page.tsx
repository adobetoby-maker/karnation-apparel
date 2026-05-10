import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { getArticle, articles } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { siteInfo } from "@/lib/siteInfo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const desc = article.excerpt.length >= 120 && article.excerpt.length <= 160
    ? article.excerpt
    : article.excerpt.slice(0, 157) + "...";

  return buildMetadata(article.title, desc, `/blog/${slug}`);
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const paragraphs = article.body.split("\n\n");

  return (
    <>
      <section className="bg-brand text-white">
        <div className="max-w-3xl mx-auto px-4 py-14">
          <Link href="/blog" className="text-champagne text-sm hover:text-white mb-6 inline-block">
            ← Back to Blog
          </Link>
          <h1 className="font-heading text-3xl md:text-4xl font-bold leading-tight mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-champagne text-sm">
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
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none text-text-muted">
          {paragraphs.map((block, i) => {
            if (block.startsWith("## ")) {
              return (
                <h2
                  key={i}
                  className="font-heading text-2xl font-bold text-brand mt-10 mb-4"
                >
                  {block.slice(3)}
                </h2>
              );
            }
            if (block.startsWith("**") && block.endsWith("**")) {
              return (
                <p key={i} className="font-semibold text-text mb-4">
                  {block.slice(2, -2)}
                </p>
              );
            }
            return (
              <p key={i} className="mb-4 leading-relaxed">
                {block}
              </p>
            );
          })}
        </div>
      </article>

      {/* CTA */}
      <section className="bg-champagne border-t border-champagne/50">
        <div className="max-w-3xl mx-auto px-4 py-12 text-center">
          <p className="font-heading text-xl font-bold text-brand mb-3">
            Ready to Find Your Real Size?
          </p>
          <p className="text-text-muted text-sm mb-6">
            Karnation is at {siteInfo.address}. Walk in Monday–Saturday.
          </p>
          <a
            href={siteInfo.phoneTel}
            className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded hover:bg-brand-light transition-colors"
          >
            Call {siteInfo.phone}
          </a>
        </div>
      </section>
    </>
  );
}
