import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { 
  LayoutDashboard, 
  FileText, 
  Palette, 
  Component,
  BookOpen,
  Wrench
} from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function DesignIndex() {
  const resources = [
    {
      icon: Component,
      title: 'Component Showcase',
      description: 'Interactive preview of all section designs with live examples and filtering.',
      link: '/component-showcase',
      color: 'text-blue-500',
    },
    {
      icon: Palette,
      title: 'Design System',
      description: 'Complete design specifications including typography, colors, spacing, and patterns.',
      link: '/DESIGN_SYSTEM.md',
      external: true,
      color: 'text-purple-500',
    },
    {
      icon: Wrench,
      title: 'Section Management',
      description: 'Practical guide for adding, editing, and managing sections across all pages.',
      link: '/SECTION_MANAGEMENT.md',
      external: true,
      color: 'text-green-500',
    },
    {
      icon: LayoutDashboard,
      title: 'Admin Dashboard',
      description: 'Manage content, view inquiries, and monitor site performance.',
      link: '/admin',
      color: 'text-orange-500',
    },
  ];

  const pages = [
    { name: 'Home', path: '/', sections: 7 },
    { name: 'Services', path: '/services', sections: 3 },
    { name: 'Case Studies', path: '/case-studies', sections: 3 },
    { name: 'Testimonials', path: '/testimonials', sections: 3 },
    { name: 'Blog', path: '/blog', sections: 3 },
    { name: 'Events', path: '/events', sections: 3 },
    { name: 'Gallery', path: '/gallery', sections: 2 },
    { name: 'Contact', path: '/contact', sections: 2 },
  ];

  const sectionTypes = [
    { name: 'Hero Section', count: 1, pages: ['Home'] },
    { name: 'Page Header', count: 8, pages: ['All pages'] },
    { name: '3-Column Grid', count: 4, pages: ['Case Studies', 'Testimonials', 'Blog'] },
    { name: '2-Column Grid', count: 2, pages: ['Services', 'Home'] },
    { name: 'Gallery Grid', count: 1, pages: ['Gallery'] },
    { name: 'Vertical Feed', count: 2, pages: ['Blog', 'Events'] },
    { name: 'Form Section', count: 2, pages: ['Contact', 'Home'] },
    { name: 'Stats Section', count: 1, pages: ['Testimonials'] },
    { name: 'CTA Section', count: 3, pages: ['Services', 'Events'] },
    { name: 'Editorial Cards', count: 'Multiple', pages: ['Various'] },
  ];

  return (
    <>
      <PageHeader
        label="Design Resources"
        title="Design System Hub"
        description="Your central resource for managing all aspects of the website design and sections."
      />

      {/* Main Resources */}
      <section className="container pb-20">
        <div className="grid md:grid-cols-2 gap-8">
          {resources.map((resource) => (
            <article key={resource.title} className="editorial-card p-8 group hover:border-foreground/20 transition-colors">
              <resource.icon className={`size-6 ${resource.color} mb-6`} strokeWidth={1.5} />
              <h2 className="font-display text-2xl mb-3">{resource.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                {resource.description}
              </p>
              {resource.external ? (
                <Button variant="outline" asChild>
                  <a href={resource.link} target="_blank" rel="noopener noreferrer">
                    View Resource
                  </a>
                </Button>
              ) : (
                <Button variant="outline" asChild>
                  <Link href={resource.link}>View Resource</Link>
                </Button>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Pages Overview */}
      <section className="bg-muted/50 border-y border-border">
        <div className="container py-20">
          <div className="mb-12">
            <p className="section-label mb-3">Overview</p>
            <h2 className="font-display text-3xl md:text-4xl mb-3">All Pages</h2>
            <p className="text-muted-foreground">Quick access to all pages on the website.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {pages.map((page) => (
              <Link key={page.path} href={page.path}>
                <a className="block editorial-card p-6 hover:border-foreground/20 transition-colors">
                  <h3 className="font-display text-lg mb-2">{page.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {page.sections} section{page.sections !== 1 ? 's' : ''}
                  </p>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section Types */}
      <section className="container py-20">
        <div className="mb-12">
          <p className="section-label mb-3">Components</p>
          <h2 className="font-display text-3xl md:text-4xl mb-3">Section Types</h2>
          <p className="text-muted-foreground">Reusable section patterns used across the site.</p>
        </div>

        <div className="border border-border divide-y divide-border">
          {sectionTypes.map((section) => (
            <div key={section.name} className="p-6 flex items-center justify-between hover:bg-muted/30 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium mb-1">{section.name}</h3>
                <p className="text-sm text-muted-foreground">
                  Used in: {section.pages.join(', ')}
                </p>
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {typeof section.count === 'number' ? `${section.count}×` : section.count}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-muted/50 border-t border-border">
        <div className="container py-20 text-center max-w-2xl mx-auto">
          <FileText className="size-12 mx-auto mb-6 text-muted-foreground" strokeWidth={1} />
          <h2 className="font-display text-3xl md:text-4xl mb-4">Need help?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Check out the design documentation for detailed guidelines, patterns, and best practices.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/component-showcase">View Components</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/DESIGN_SYSTEM.md" target="_blank" rel="noopener noreferrer">
                Design System
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Design Stats */}
      <section className="container py-16 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-display text-4xl mb-1">{pages.length}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Pages</p>
          </div>
          <div>
            <p className="font-display text-4xl mb-1">{sectionTypes.length}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Section Types</p>
          </div>
          <div>
            <p className="font-display text-4xl mb-1">56</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">UI Components</p>
          </div>
          <div>
            <p className="font-display text-4xl mb-1">100%</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Responsive</p>
          </div>
        </div>
      </section>
    </>
  );
}
