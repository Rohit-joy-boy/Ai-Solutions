import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function Blog() {
  const { data: articles, isLoading } = trpc.articles.list.useQuery();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(articles?.map(() => 'Technology') || []));
  const filtered = articles;

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <>
      <PageHeader
          label="Journal"
          title="Latest insights"
          description="Thoughts on AI, software development, and building products that matter."
        />

      {categories.length > 0 && (
        <section className="container pb-12">
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant={selectedCategory === null ? 'default' : 'outline'}
              size="sm"
            >
              All articles
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </section>
      )}

      <section className="container pb-20 md:pb-28">
        {isLoading ? (
          <p className="text-muted-foreground text-center">Loading articles...</p>
        ) : (
          <div className="divide-y divide-border border border-border">
            {filtered?.map((article) => (
              <article key={article.id} className="flex flex-col lg:flex-row gap-6 lg:gap-12 p-6 md:p-10 bg-background">
                {article.imageUrl && (
                  <div className="lg:w-48 shrink-0 aspect-[4/3] lg:aspect-square overflow-hidden border border-border">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-3">
                    <p className="section-label">Technology</p>
                    <time className="text-xs text-muted-foreground">{formatDate(article.publishedAt)}</time>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl mb-3">{article.title}</h2>
                  <p className="text-muted-foreground leading-relaxed flex-grow mb-6">{article.excerpt}</p>
                  <Button variant="outline" className="w-fit">
                    Read more <ArrowRight className="ml-2 size-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
