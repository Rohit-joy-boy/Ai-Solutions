import { trpc } from '@/lib/trpc';
import { PageHeader } from '@/components/SiteLayout';

export default function Testimonials() {
  const { data: testimonials, isLoading } = trpc.testimonials.list.useQuery();

  return (
    <>
      <PageHeader
          label="Testimonials"
          title="Client voices"
          description="Perspectives from the organizations we've partnered with."
        />

      <section className="container pb-20 md:pb-28">
        {isLoading ? (
          <p className="text-muted-foreground text-center">Loading testimonials...</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial) => (
              <blockquote key={testimonial.id} className="editorial-card p-8 flex flex-col">
                <p className="font-display text-xl leading-relaxed italic flex-grow">
                  &ldquo;{testimonial.testimonialText}&rdquo;
                </p>
                <footer className="mt-8 pt-6 border-t border-border">
                  <p className="font-medium text-sm">{testimonial.customerName}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {testimonial.customerTitle}, {testimonial.company}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-border bg-muted/50">
        <div className="container py-20 md:py-28">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <p className="font-display text-5xl md:text-6xl mb-2">500+</p>
              <p className="text-sm text-muted-foreground tracking-wide">Satisfied clients</p>
            </div>
            <div>
              <p className="font-display text-5xl md:text-6xl mb-2">98%</p>
              <p className="text-sm text-muted-foreground tracking-wide">Satisfaction rate</p>
            </div>
            <div>
              <p className="font-display text-5xl md:text-6xl mb-2">1000+</p>
              <p className="text-sm text-muted-foreground tracking-wide">Projects delivered</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
