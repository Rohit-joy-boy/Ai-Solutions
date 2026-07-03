import { useState, useRef } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowRight, Code, Lightbulb, Users, Zap } from 'lucide-react';
import { HeroSection, SectionHeading } from '@/components/SiteLayout';
import { SplineScene } from '@/components/ui/spline';
import { cn } from '@/lib/utils';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    country: '',
    jobTitle: '',
    jobDetails: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  const { data: caseStudies } = trpc.caseStudies.list.useQuery();
  const { data: testimonials } = trpc.testimonials.list.useQuery();
  const { data: articles } = trpc.articles.list.useQuery();
  const { data: upcomingEvents } = trpc.events.upcoming.useQuery();

  const createInquiry = trpc.inquiries.create.useMutation({
    onSuccess: () => {
      toast.success('Thank you. We will be in touch shortly.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        companyName: '',
        country: '',
        jobTitle: '',
        jobDetails: '',
      });
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to submit form');
    },
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createInquiry.mutateAsync(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    { icon: Zap, title: 'AI Virtual Assistant', desc: 'Intelligent assistants that understand context and respond with precision.' },
    { icon: Code, title: 'Software Prototyping', desc: 'Rapid validation through focused, iterative prototype development.' },
    { icon: Users, title: 'Software Engineering', desc: 'Full-stack architecture built for scale, reliability, and longevity.' },
    { icon: Lightbulb, title: 'Innovation Consulting', desc: 'Strategic guidance for thoughtful digital transformation.' },
  ];

  return (
    <>
      {/* Hero */}
      <HeroSection>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center pt-20 md:pt-28 pb-24 md:pb-32 text-white">
          <div>
            <p className="section-label mb-6 text-white/60">AI &amp; Software Engineering</p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-balance">
              Transform your business with considered, AI-powered solutions
            </h1>
            <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
              We help organizations build virtual assistants and software systems
              that are as clear in purpose as they are capable in execution.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button onClick={scrollToContact} size="lg">
                Start a conversation <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white" asChild>
                <a href="/services">Explore services</a>
              </Button>
            </div>
          </div>

          <div className="relative h-[420px] sm:h-[480px] lg:h-[560px]">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </HeroSection>

      {/* Services */}
      <section className="container py-20 md:py-32">
        <SectionHeading
          label="What we do"
          title="Core services"
          description="Comprehensive capabilities tailored to your organization's needs."
        />
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, i) => (
            <article
              key={i}
              className="group relative bg-gradient-to-br from-background to-muted/30 border border-border rounded-lg p-8 md:p-10 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg"
            >
              <div className="absolute top-8 right-8 size-12 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <service.icon className="size-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl md:text-3xl mb-4 pr-16">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              <div className="mt-6 inline-flex items-center text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                Learn more 
                <ArrowRight className="ml-1 size-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      {caseStudies && caseStudies.length > 0 && (
        <section className="bg-muted/30 border-y border-border">
          <div className="container py-20 md:py-32">
            <SectionHeading
              label="Work"
              title="Case studies"
              description="Measured outcomes across industries."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {caseStudies.map((study) => (
                <article key={study.id} className="group editorial-card overflow-hidden hover:shadow-xl transition-all duration-300">
                  {study.imageUrl && (
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={study.imageUrl}
                        alt={study.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6 md:p-7">
                    <p className="section-label mb-3 text-primary">{study.industry}</p>
                    <h3 className="font-display text-xl md:text-2xl mb-3 group-hover:text-primary transition-colors">{study.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">{study.description}</p>
                    {study.results && (
                      <div className="pt-4 border-t border-border">
                        <p className="text-sm font-semibold text-foreground">{study.results}</p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a href="/case-studies" className="inline-flex items-center text-sm font-medium link-underline group">
                View all case studies
                <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="container py-20 md:py-32">
          <SectionHeading
            label="Clients"
            title="What people say"
            description="Trusted by organizations that value substance over spectacle."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.id} className="relative editorial-card p-8 md:p-9 flex flex-col bg-gradient-to-br from-background to-muted/20 hover:shadow-lg transition-all duration-300">
                <div className="absolute top-6 left-6 text-6xl text-primary/10 font-serif leading-none">&ldquo;</div>
                <p className="relative font-display text-lg md:text-xl leading-relaxed flex-grow pt-8">
                  {testimonial.testimonialText}
                </p>
                <footer className="mt-8 pt-6 border-t border-border">
                  <p className="font-semibold text-sm text-foreground">{testimonial.customerName}</p>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    {testimonial.customerTitle}<br />
                    <span className="text-primary">{testimonial.company}</span>
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Blog */}
      {articles && articles.length > 0 && (
        <section className="bg-muted/30 border-y border-border">
          <div className="container py-20 md:py-32">
            <SectionHeading
              label="Journal"
              title="Latest writing"
              description="Perspectives from our team on AI, engineering, and innovation."
            />
            <div className="space-y-0">
              {articles.map((article, idx) => (
                <article key={article.id} className={cn(
                  "group flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 bg-background border border-border hover:border-foreground/20 transition-all duration-300 hover:shadow-md",
                  idx === 0 && "rounded-t-lg",
                  idx === articles.length - 1 && "rounded-b-lg"
                )}>
                  <time className="text-xs text-muted-foreground tracking-wide shrink-0 md:w-28 pt-1 font-medium">
                    {new Date(article.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                  <div className="flex-1">
                    <h3 className="font-display text-xl md:text-2xl mb-3 group-hover:text-primary transition-colors">{article.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{article.excerpt}</p>
                    <div className="mt-4 inline-flex items-center text-sm font-medium text-foreground group-hover:gap-2 transition-all">
                      Read article
                      <ArrowRight className="ml-1 size-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a href="/blog" className="inline-flex items-center text-sm font-medium link-underline group">
                Read all articles
                <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Events */}
      {upcomingEvents && upcomingEvents.length > 0 && (
        <section className="container py-20 md:py-32">
          <SectionHeading
            label="Events"
            title="Upcoming gatherings"
            description="Workshops, webinars, and conversations worth your time."
          />
          <div className="space-y-5">
            {upcomingEvents.map((event) => (
              <article key={event.id} className="group editorial-card p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 hover:shadow-lg transition-all duration-300 hover:border-foreground/20">
                <div className="shrink-0 md:w-28 flex md:flex-col items-center md:items-start gap-3 md:gap-0">
                  <div className="text-center bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-4 md:w-full">
                    <p className="font-display text-4xl md:text-5xl leading-none text-primary">
                      {new Date(event.eventDate).getDate()}
                    </p>
                    <p className="text-[0.625rem] uppercase tracking-widest text-muted-foreground mt-2 font-semibold">
                      {new Date(event.eventDate).toLocaleDateString('en-US', { month: 'short' })}
                    </p>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl md:text-2xl mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{event.description}</p>
                  {event.location && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section ref={contactRef} className="bg-gradient-to-b from-muted/30 to-muted/50 border-t border-border">
        <div className="container py-20 md:py-32">
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              label="Contact"
              title="Tell us about your project"
              description="Share a few details and we'll respond within two business days."
              className="text-center [&_p]:mx-auto mb-16"
            />
            <form onSubmit={handleFormSubmit} className="space-y-8 border border-border bg-background rounded-xl p-8 md:p-12 shadow-lg">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Name *</label>
                  <Input name="name" value={formData.name} onChange={handleFormChange} placeholder="Your name" required className="h-11" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Email *</label>
                  <Input name="email" type="email" value={formData.email} onChange={handleFormChange} placeholder="you@company.com" required className="h-11" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Phone *</label>
                  <Input name="phone" value={formData.phone} onChange={handleFormChange} placeholder="+1 (555) 000-0000" required className="h-11" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Company *</label>
                  <Input name="companyName" value={formData.companyName} onChange={handleFormChange} placeholder="Company name" required className="h-11" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Country *</label>
                  <Input name="country" value={formData.country} onChange={handleFormChange} placeholder="Country" required className="h-11" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Job title *</label>
                  <Input name="jobTitle" value={formData.jobTitle} onChange={handleFormChange} placeholder="Your role" required className="h-11" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Project details *</label>
                <Textarea
                  name="jobDetails"
                  value={formData.jobDetails}
                  onChange={handleFormChange}
                  placeholder="Describe your goals, timeline, and requirements..."
                  required
                  className="min-h-40 resize-none"
                />
              </div>
              <Button type="submit" disabled={isSubmitting || createInquiry.isPending} className="w-full h-12 text-base" size="lg">
                {isSubmitting || createInquiry.isPending ? 'Sending...' : 'Send message'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
