import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Lightbulb, Users, Zap } from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function Services() {
  const scrollToContact = () => {
    window.location.href = '/contact';
  };

  const services = [
    {
      icon: Zap,
      title: 'AI Virtual Assistant',
      description: 'Smart, responsive assistants powered by advanced AI that understand context and deliver intelligent solutions.',
      features: ['24/7 Availability', 'Natural Language Processing', 'Multi-language Support', 'Custom Training'],
    },
    {
      icon: Code,
      title: 'Software Prototyping',
      description: 'Rapid prototyping and MVP development to validate your ideas quickly and efficiently.',
      features: ['Quick Turnaround', 'Interactive Demos', 'User Testing', 'Iterative Design'],
    },
    {
      icon: Users,
      title: 'Software Engineering',
      description: 'Full-stack development and architecture services for scalable, robust applications.',
      features: ['Cloud Architecture', 'API Development', 'Database Design', 'DevOps Integration'],
    },
    {
      icon: Lightbulb,
      title: 'Innovation Consulting',
      description: 'Strategic guidance for digital transformation and innovation across your organization.',
      features: ['Strategy Sessions', 'Technology Roadmap', 'Team Training', 'Change Management'],
    },
  ];

  return (
    <>
      <PageHeader
          label="Services"
          title="What we offer"
          description="Comprehensive solutions tailored to your business — delivered with clarity, craft, and care."
        />

      <section className="container pb-20 md:pb-28">
        <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <article key={i} className="bg-background p-8 md:p-10 flex flex-col">
                <Icon className="size-5 text-muted-foreground mb-6" strokeWidth={1.5} />
                <h2 className="font-display text-2xl md:text-3xl mb-4">{service.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">{service.description}</p>
                <ul className="space-y-2 mb-8 flex-grow">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-baseline gap-3">
                      <span className="text-foreground">—</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" onClick={scrollToContact} className="w-fit">
                  Learn more <ArrowRight className="ml-2 size-4" />
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border bg-muted/50">
        <div className="container py-20 md:py-28 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl mb-4">Ready to begin?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Let&apos;s discuss how AI-Solution can help you achieve your goals.
          </p>
          <Button size="lg" onClick={scrollToContact}>
            Get started today
          </Button>
        </div>
      </section>
    </>
  );
}
