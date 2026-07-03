import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function Contact() {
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

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@ai-solution.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: MapPin, label: 'Address', value: '123 Innovation Street, Tech City, TC 12345' },
  ];

  return (
    <>
      <PageHeader
          label="Contact"
          title="Get in touch"
          description="Have a question or ready to start? We'd like to hear from you."
        />

      <section className="container pb-20 md:pb-28">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="space-y-8">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex gap-4">
                <item.icon className="size-5 text-muted-foreground shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="section-label mb-1">{item.label}</p>
                  <p className="text-sm leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <form
              onSubmit={handleFormSubmit}
              className="space-y-6 border border-border bg-card p-8 md:p-10"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Full name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Phone
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Company
                  </label>
                  <Input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleFormChange}
                    placeholder="Company name"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Country
                  </label>
                  <Input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleFormChange}
                    placeholder="Country"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Job title
                  </label>
                  <Input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleFormChange}
                    placeholder="Your role"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                  Project details
                </label>
                <Textarea
                  name="jobDetails"
                  value={formData.jobDetails}
                  onChange={handleFormChange}
                  placeholder="Tell us about your project or inquiry..."
                  className="min-h-32"
                  required
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
                {isSubmitting ? 'Sending...' : 'Send message'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
