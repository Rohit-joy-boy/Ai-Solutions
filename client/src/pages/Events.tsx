import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function Events() {
  const { data: events, isLoading } = trpc.events.upcoming.useQuery();

  return (
    <>
      <PageHeader
          label="Events"
          title="Upcoming gatherings"
          description="Webinars, workshops, and conversations on AI and software innovation."
        />

      <section className="container pb-20 md:pb-28 max-w-3xl">
        {isLoading ? (
          <p className="text-muted-foreground text-center">Loading events...</p>
        ) : events && events.length > 0 ? (
          <div className="space-y-6">
            {events.map((event) => (
              <article key={event.id} className="editorial-card p-6 md:p-8">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="shrink-0 sm:w-20 text-center sm:text-left">
                    <p className="font-display text-4xl leading-none">
                      {new Date(event.eventDate).getDate()}
                    </p>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                      {new Date(event.eventDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-2xl mb-3">{event.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">{event.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span>
                        {new Date(event.eventDate).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      {event.location && (
                        <span className="flex items-center gap-1.5">
                          <MapPin className="size-3.5" />
                          {event.location}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" className="shrink-0 self-start">
                    Register <ArrowRight className="ml-2 size-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-12">
            No upcoming events at the moment. Check back soon.
          </p>
        )}
      </section>

      <section className="border-t border-border bg-muted/50">
        <div className="container py-20 md:py-28 text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl mb-4">Stay informed</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Subscribe to hear about upcoming events and exclusive content.
          </p>
          <Button size="lg">Subscribe</Button>
        </div>
      </section>
    </>
  );
}
