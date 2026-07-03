import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function CaseStudies() {
  const { data: caseStudies, isLoading } = trpc.caseStudies.list.useQuery();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(caseStudies?.map((cs) => cs.industry) || []));
  const filtered = selectedCategory
    ? caseStudies?.filter((cs) => cs.industry === selectedCategory)
    : caseStudies;

  return (
    <>
      <PageHeader
          label="Portfolio"
          title="Case studies"
          description="How we've helped organizations transform with thoughtful AI and software solutions."
        />

      {categories.length > 0 && (
        <section className="container pb-12">
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant={selectedCategory === null ? 'default' : 'outline'}
              size="sm"
            >
              All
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
          <p className="text-muted-foreground text-center">Loading case studies...</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered?.map((caseStudy) => (
              <article key={caseStudy.id} className="editorial-card flex flex-col">
                {caseStudy.imageUrl && (
                  <div className="aspect-[4/3] overflow-hidden border-b border-border">
                    <img
                      src={caseStudy.imageUrl}
                      alt={caseStudy.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <p className="section-label mb-3">{caseStudy.industry}</p>
                  <h2 className="font-display text-2xl mb-3">{caseStudy.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow mb-6">
                    {caseStudy.description}
                  </p>
                  {caseStudy.results && (
                    <p className="text-sm font-medium pt-6 border-t border-border mb-6">
                      {caseStudy.results}
                    </p>
                  )}
                  <Button variant="outline" className="w-fit">
                    View details <ArrowRight className="ml-2 size-4" />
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
