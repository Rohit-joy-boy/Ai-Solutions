import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowRight, 
  Code, 
  Lightbulb, 
  Users, 
  Zap,
  Mail,
  Phone,
  MapPin 
} from 'lucide-react';
import { PageHeader, SectionHeading, HeroSection } from '@/components/SiteLayout';

export default function ComponentShowcase() {
  const [activeSection, setActiveSection] = useState('all');

  const sections = [
    { id: 'hero', name: 'Hero Section', pages: ['Home'] },
    { id: 'page-header', name: 'Page Header', pages: ['All Pages'] },
    { id: 'three-col-grid', name: '3-Column Grid', pages: ['Case Studies, Testimonials'] },
    { id: 'two-col-grid', name: '2-Column Grid', pages: ['Services'] },
    { id: 'gallery-grid', name: 'Gallery Grid', pages: ['Gallery'] },
    { id: 'vertical-feed', name: 'Vertical Feed', pages: ['Blog, Events'] },
    { id: 'form', name: 'Form Section', pages: ['Contact, Home'] },
    { id: 'stats', name: 'Stats/Metrics', pages: ['Testimonials'] },
    { id: 'cta', name: 'CTA Section', pages: ['Services, Events'] },
    { id: 'cards', name: 'Editorial Cards', pages: ['Multiple'] },
  ];

  const filterSections = (id: string) => {
    setActiveSection(id);
  };

  const mockServices = [
    { icon: Zap, title: 'AI Virtual Assistant', desc: 'Intelligent assistants that understand context.' },
    { icon: Code, title: 'Software Prototyping', desc: 'Rapid validation through focused prototypes.' },
    { icon: Users, title: 'Software Engineering', desc: 'Full-stack architecture built for scale.' },
    { icon: Lightbulb, title: 'Innovation Consulting', desc: 'Strategic guidance for transformation.' },
  ];

  const mockCaseStudies = [
    {
      id: 1,
      title: 'Global Retail Transformation',
      industry: 'Retail',
      description: 'AI-powered inventory management for 500+ locations.',
      results: 'Reduced stockouts by 45%',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    },
    {
      id: 2,
      title: 'Healthcare AI Assistant',
      industry: 'Healthcare',
      description: 'ML system for early-stage lung cancer detection.',
      results: '94% accuracy in detection',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    },
    {
      id: 3,
      title: 'Financial Fraud Detection',
      industry: 'Finance',
      description: 'Real-time fraud detection processing millions of transactions.',
      results: 'Prevented $50M+ annually',
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
    },
  ];

  const showSection = (sectionId: string) => {
    return activeSection === 'all' || activeSection === sectionId;
  };

  return (
    <>
      <PageHeader
        label="Design System"
        title="Component Showcase"
        description="Preview and manage all section designs across the website."
      />

      {/* Filter Nav */}
      <section className="container pb-12 sticky top-0 bg-background z-10 pt-6 border-b border-border">
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => filterSections('all')}
            variant={activeSection === 'all' ? 'default' : 'outline'}
            size="sm"
          >
            All Sections
          </Button>
          {sections.map((section) => (
            <Button
              key={section.id}
              onClick={() => filterSections(section.id)}
              variant={activeSection === section.id ? 'default' : 'outline'}
              size="sm"
            >
              {section.name}
            </Button>
          ))}
        </div>
      </section>

      <div className="container pb-20 md:pb-28 space-y-20">
        {/* 1. Hero Section */}
        {showSection('hero') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Hero Section</h2>
                <p className="text-sm text-muted-foreground">Used in: Home page</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Home</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <HeroSection className="pb-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <p className="section-label mb-6 text-white/60">AI & Software Engineering</p>
                    <h1 className="font-display text-4xl lg:text-5xl leading-tight tracking-tight text-white">
                      Transform your business with AI-powered solutions
                    </h1>
                    <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">
                      We help organizations build virtual assistants and software systems.
                    </p>
                    <div className="mt-8 flex gap-4">
                      <Button>
                        Start a conversation <ArrowRight className="ml-2 size-4" />
                      </Button>
                      <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                        Explore services
                      </Button>
                    </div>
                  </div>
                  <div className="h-[300px] bg-muted/20 rounded flex items-center justify-center text-white/50">
                    3D Scene Placeholder
                  </div>
                </div>
              </HeroSection>
            </div>
          </div>
        )}

        {/* 2. Page Header */}
        {showSection('page-header') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Page Header</h2>
                <p className="text-sm text-muted-foreground">Used in: All pages</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">All Pages</span>
            </div>
            <div className="border-2 border-dashed border-border p-8 bg-muted/30">
              <PageHeader
                label="Section"
                title="Page Title"
                description="A brief description that provides context about the page content."
              />
            </div>
          </div>
        )}

        {/* 3. Three-Column Grid */}
        {showSection('three-col-grid') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">3-Column Grid</h2>
                <p className="text-sm text-muted-foreground">Used in: Case Studies, Testimonials</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Case Studies</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <SectionHeading
                label="Work"
                title="Case studies"
                description="Measured outcomes across industries."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockCaseStudies.map((study) => (
                  <article key={study.id} className="editorial-card">
                    <div className="aspect-[4/3] overflow-hidden border-b border-border">
                      <img
                        src={study.imageUrl}
                        alt={study.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <p className="section-label mb-3">{study.industry}</p>
                      <h3 className="font-display text-xl mb-2">{study.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {study.description}
                      </p>
                      <p className="text-sm font-medium">{study.results}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Two-Column Grid */}
        {showSection('two-col-grid') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">2-Column Grid with Borders</h2>
                <p className="text-sm text-muted-foreground">Used in: Services, Home</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Services</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <SectionHeading
                label="What we do"
                title="Core services"
                description="Comprehensive capabilities tailored to your needs."
              />
              <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
                {mockServices.map((service, i) => (
                  <article key={i} className="bg-background p-8 md:p-10">
                    <service.icon className="size-5 text-muted-foreground mb-6" strokeWidth={1.5} />
                    <h3 className="font-display text-2xl mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {service.desc}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. Gallery Grid */}
        {showSection('gallery-grid') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Gallery Grid</h2>
                <p className="text-sm text-muted-foreground">Used in: Gallery</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Gallery</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="aspect-[4/3] overflow-hidden border border-border bg-muted"
                  >
                    <img
                      src={`https://images.unsplash.com/photo-154057546706${i}-178a50c2df87?w=600`}
                      alt={`Gallery ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. Vertical Feed */}
        {showSection('vertical-feed') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Vertical Feed / List</h2>
                <p className="text-sm text-muted-foreground">Used in: Blog, Events</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Blog</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <div className="divide-y divide-border border border-border">
                {[1, 2, 3].map((i) => (
                  <article key={i} className="flex gap-6 p-6 md:p-8 bg-background">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <p className="section-label">Technology</p>
                        <time className="text-xs text-muted-foreground">June {i}, 2026</time>
                      </div>
                      <h3 className="font-display text-2xl mb-2">Article Title {i}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Brief excerpt describing the article content and main points...
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 7. Form Section */}
        {showSection('form') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Form Section</h2>
                <p className="text-sm text-muted-foreground">Used in: Contact, Home</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Contact</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <form className="space-y-6 border border-border bg-card p-8">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                      Full Name
                    </label>
                    <Input placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                      Email
                    </label>
                    <Input type="email" placeholder="you@company.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Message
                  </label>
                  <Textarea placeholder="Your message..." className="min-h-32" />
                </div>
                <Button type="button" className="w-full" size="lg">
                  Send message
                </Button>
              </form>
            </div>
          </div>
        )}

        {/* 8. Stats Section */}
        {showSection('stats') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Stats / Metrics</h2>
                <p className="text-sm text-muted-foreground">Used in: Testimonials</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Testimonials</span>
            </div>
            <div className="border-2 border-dashed border-border p-8 bg-muted/30">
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
          </div>
        )}

        {/* 9. CTA Section */}
        {showSection('cta') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Call-to-Action (CTA)</h2>
                <p className="text-sm text-muted-foreground">Used in: Services, Events</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Services</span>
            </div>
            <div className="border-2 border-dashed border-border overflow-hidden">
              <section className="bg-muted/50 border-t border-border">
                <div className="container py-20 text-center max-w-2xl mx-auto">
                  <h2 className="font-display text-3xl md:text-4xl mb-4">Ready to begin?</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Let's discuss how we can help you achieve your goals.
                  </p>
                  <Button size="lg">Get started today</Button>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* 10. Editorial Cards */}
        {showSection('cards') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl mb-1">Editorial Cards</h2>
                <p className="text-sm text-muted-foreground">Reusable card pattern</p>
              </div>
              <span className="text-xs bg-muted px-3 py-1 rounded">Multiple</span>
            </div>
            <div className="border-2 border-dashed border-border p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <article className="editorial-card p-8">
                  <p className="section-label mb-3">Category</p>
                  <h3 className="font-display text-2xl mb-3">Card Title</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Card description text that provides context and information.
                  </p>
                  <Button variant="outline" className="w-fit">
                    Learn more <ArrowRight className="ml-2 size-4" />
                  </Button>
                </article>

                <article className="editorial-card">
                  <div className="aspect-[4/3] overflow-hidden border-b border-border bg-muted">
                    <img
                      src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600"
                      alt="Card"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="section-label mb-3">Category</p>
                    <h3 className="font-display text-xl mb-2">Card with Image</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Card with image variation showing editorial styling.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Design System Footer */}
      <section className="border-t border-border bg-muted/50">
        <div className="container py-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            📘 Complete design system documentation
          </p>
          <Button variant="outline" asChild>
            <a href="/DESIGN_SYSTEM.md" target="_blank">
              View Design System Docs
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
