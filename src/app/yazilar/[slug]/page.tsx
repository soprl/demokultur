import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog-posts";
import { contributors } from "@/data/contributors";
import { BlogCard } from "@/components/cards/blog-card";
import { formatDateTR } from "@/lib/site";

type BlogDetailProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) notFound();

  const author = contributors.find((person) => person.id === post.authorId);
  const related = blogPosts.filter((item) => item.category === post.category && item.id !== post.id);

  return (
    <div className="py-12">
      <article className="mx-auto max-w-4xl">
        <div className="h-[320px] rounded-3xl bg-cover bg-center md:h-[460px]" style={{ backgroundImage: `url(${post.coverImage})` }} />
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7d69]">{post.category}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#0f1a2f] md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-[#4f5b6d]">
          {author?.name} • {formatDateTR(post.publishedAt)} • {post.readingTime}
        </p>
        <div className="mt-8 space-y-6 text-[17px] leading-8 text-[#2f3c4d]">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <blockquote className="rounded-2xl border-l-4 border-[#a8977f] bg-[#f5f0e7] p-6 italic text-[#1f2937]">
            &quot;Bir şehri gerçekten tanımak, yalnızca görülecek yerleri değil; o yerin ritmini
            ve gündelik yaşamını hissetmekle başlar.&quot;
          </blockquote>
        </div>
      </article>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-[#0f1a2f]">İlgili Yazılar</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {related.slice(0, 2).map((item) => (
            <BlogCard key={item.id} post={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
