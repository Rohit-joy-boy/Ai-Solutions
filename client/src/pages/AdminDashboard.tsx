'use client';

import { useState, useMemo } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  LogOut, 
  Eye, 
  EyeOff, 
  Mail, 
  Phone, 
  Briefcase, 
  MapPin, 
  FileText, 
  Search, 
  Calendar,
  Users,
  TrendingUp,
  Filter,
  X
} from 'lucide-react';
import { useLocation } from 'wouter';
import { cn } from '@/lib/utils';

type Inquiry = {
  id: number;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  country: string;
  jobTitle: string;
  jobDetails: string;
  createdAt: Date;
};

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [filterCountry, setFilterCountry] = useState<string>('');

  // Fetch inquiries and count
  const { data: inquiries, refetch: refetchInquiries } = trpc.inquiries.list.useQuery(
    undefined,
    { enabled: isLoggedIn }
  );
  const { data: inquiryCount } = trpc.inquiries.count.useQuery(
    undefined,
    { enabled: isLoggedIn }
  );

  // Admin login mutation
  const adminLogin = trpc.admin.login.useMutation({
    onSuccess: () => {
      toast.success('Logged in successfully');
      setIsLoggedIn(true);
      setUsername('');
      setPassword('');
      refetchInquiries();
    },
    onError: (error) => {
      toast.error(error.message || 'Login failed');
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      await adminLogin.mutateAsync({ username, password });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSelectedInquiry(null);
    navigate('/');
    toast.success('Logged out');
  };

  // Filter and search logic
  const filteredInquiries = useMemo(() => {
    if (!inquiries) return [];
    
    return inquiries.filter(inquiry => {
      const matchesSearch = searchQuery === '' || 
        inquiry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inquiry.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inquiry.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inquiry.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCountry = filterCountry === '' || 
        inquiry.country === filterCountry;
      
      return matchesSearch && matchesCountry;
    });
  }, [inquiries, searchQuery, filterCountry]);

  // Get unique countries for filter
  const countries = useMemo(() => {
    if (!inquiries) return [];
    return Array.from(new Set(inquiries.map(i => i.country))).sort();
  }, [inquiries]);

  // Stats calculations
  const thisMonthCount = useMemo(() => {
    if (!inquiries) return 0;
    const now = new Date();
    const thisMonth = inquiries.filter(i => {
      const date = new Date(i.createdAt);
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });
    return thisMonth.length;
  }, [inquiries]);

  const recentInquiries = useMemo(() => {
    if (!inquiries) return [];
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return inquiries.filter(i => new Date(i.createdAt) >= sevenDaysAgo).length;
  }, [inquiries]);

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(14,165,233,0.05),transparent_50%)]" />
        
        <Card className="relative w-full max-w-md p-8 md:p-10 border-slate-200 shadow-2xl bg-white/80 backdrop-blur">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-white mb-4 shadow-lg">
              <Users className="size-8" />
            </div>
            <h1 className="text-3xl font-display font-semibold text-foreground mb-2">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">Sign in to manage customer inquiries</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Username</label>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                required
                className="h-11"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoggingIn || adminLogin.isPending}
              className="w-full h-11 text-base"
              size="lg"
            >
              {isLoggingIn || adminLogin.isPending ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200/50">
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-amber-900">Security Notice:</strong> This dashboard is password-protected. Only authorized administrators can access customer data.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-lg bg-gradient-to-br from-primary to-primary/80 text-white flex items-center justify-center">
              <Users className="size-5" />
            </div>
            <div>
              <h1 className="text-xl font-display font-semibold text-foreground">
                Admin Dashboard
              </h1>
              <p className="text-xs text-muted-foreground">Customer Inquiry Management</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-slate-200 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2 font-medium">Total Inquiries</p>
                <p className="text-4xl font-display font-bold text-foreground">{inquiryCount || 0}</p>
                <p className="text-xs text-muted-foreground mt-2">All time submissions</p>
              </div>
              <div className="size-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Users className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-slate-200 bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2 font-medium">This Month</p>
                <p className="text-4xl font-display font-bold text-foreground">{thisMonthCount}</p>
                <p className="text-xs text-muted-foreground mt-2">Recent submissions</p>
              </div>
              <div className="size-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <Calendar className="size-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-slate-200 bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2 font-medium">Last 7 Days</p>
                <p className="text-4xl font-display font-bold text-foreground">{recentInquiries}</p>
                <p className="text-xs text-muted-foreground mt-2">Active engagement</p>
              </div>
              <div className="size-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <TrendingUp className="size-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Search and Filter Bar */}
        <Card className="p-4 mb-6 border-slate-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, company, or job title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="flex gap-3">
              {countries.length > 0 && (
                <div className="relative min-w-[160px]">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                  <select
                    value={filterCountry}
                    onChange={(e) => setFilterCountry(e.target.value)}
                    className="w-full h-10 pl-10 pr-4 border border-input bg-background rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">All Countries</option>
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>
              )}
              {(searchQuery || filterCountry) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setFilterCountry('');
                  }}
                  className="h-10"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
          {filteredInquiries.length !== inquiries?.length && (
            <p className="text-xs text-muted-foreground mt-3">
              Showing {filteredInquiries.length} of {inquiries?.length || 0} inquiries
            </p>
          )}
        </Card>

        {/* Inquiries Grid/List */}
        {filteredInquiries && filteredInquiries.length > 0 ? (
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredInquiries.map((inquiry) => (
              <Card 
                key={inquiry.id} 
                className={cn(
                  "p-6 border-slate-200 hover:shadow-lg transition-all duration-200 cursor-pointer",
                  selectedInquiry?.id === inquiry.id && "ring-2 ring-primary border-primary"
                )}
                onClick={() => setSelectedInquiry(inquiry)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                      {inquiry.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{inquiry.jobTitle} at {inquiry.companyName}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {new Date(inquiry.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </Badge>
                </div>

                <div className="space-y-2.5 mb-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="size-4 text-primary shrink-0" />
                    <a 
                      href={`mailto:${inquiry.email}`} 
                      className="text-foreground hover:text-primary transition-colors truncate"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {inquiry.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="size-4 text-primary shrink-0" />
                    <a 
                      href={`tel:${inquiry.phone}`} 
                      className="text-foreground hover:text-primary transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {inquiry.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="size-4 text-primary shrink-0" />
                    <span className="text-muted-foreground">{inquiry.country}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {inquiry.jobDetails}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center border-slate-200">
            <div className="inline-flex items-center justify-center size-16 rounded-full bg-slate-100 mb-4">
              <Search className="size-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No inquiries found</h3>
            <p className="text-muted-foreground">
              {searchQuery || filterCountry ? 'Try adjusting your search or filter criteria' : 'No customer inquiries yet'}
            </p>
          </Card>
        )}
      </div>

      {/* Detailed View Modal/Sidebar */}
      {selectedInquiry && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedInquiry(null)}
        >
          <Card 
            className="max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-1">
                  {selectedInquiry.name}
                </h2>
                <p className="text-muted-foreground">
                  {selectedInquiry.jobTitle} at {selectedInquiry.companyName}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedInquiry(null)}
                className="shrink-0"
              >
                <X size={20} />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <Mail className="size-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground mb-1 font-medium">Email Address</p>
                      <a 
                        href={`mailto:${selectedInquiry.email}`} 
                        className="text-foreground hover:text-primary transition-colors font-medium break-all"
                      >
                        {selectedInquiry.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                      <Phone className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 font-medium">Phone Number</p>
                      <a 
                        href={`tel:${selectedInquiry.phone}`} 
                        className="text-foreground hover:text-primary transition-colors font-medium"
                      >
                        {selectedInquiry.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <Briefcase className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 font-medium">Company</p>
                      <p className="text-foreground font-medium">{selectedInquiry.companyName}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 font-medium">Country</p>
                      <p className="text-foreground font-medium">{selectedInquiry.country}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                      <Briefcase className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 font-medium">Job Title</p>
                      <p className="text-foreground font-medium">{selectedInquiry.jobTitle}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                      <Calendar className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 font-medium">Submitted</p>
                      <p className="text-foreground font-medium">
                        {new Date(selectedInquiry.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <FileText className="size-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground mb-3">Project Details</p>
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                      {selectedInquiry.jobDetails}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  className="flex-1"
                  onClick={() => window.open(`mailto:${selectedInquiry.email}`)}
                >
                  <Mail className="size-4 mr-2" />
                  Send Email
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.open(`tel:${selectedInquiry.phone}`)}
                >
                  <Phone className="size-4 mr-2" />
                  Call
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
