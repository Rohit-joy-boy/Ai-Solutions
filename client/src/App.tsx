import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { SiteLayout } from "./components/SiteLayout";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import Services from "./pages/Services";
import CaseStudies from "./pages/CaseStudies";
import Testimonials from "./pages/Testimonials";
import Blog from "./pages/Blog";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import ComponentShowcase from "./pages/ComponentShowcase";
import DesignIndex from "./pages/DesignIndex";
import ChatPage from "./pages/ChatPage";

function withSiteLayout<P extends object>(Component: React.ComponentType<P>) {
  return function Wrapped(props: P) {
    return (
      <SiteLayout>
        <Component {...props} />
      </SiteLayout>
    );
  };
}

const HomePage = withSiteLayout(Home);
const ServicesPage = withSiteLayout(Services);
const CaseStudiesPage = withSiteLayout(CaseStudies);
const TestimonialsPage = withSiteLayout(Testimonials);
const BlogPage = withSiteLayout(Blog);
const EventsPage = withSiteLayout(Events);
const GalleryPage = withSiteLayout(Gallery);
const ContactPage = withSiteLayout(Contact);
const ComponentShowcasePage = withSiteLayout(ComponentShowcase);
const DesignIndexPage = withSiteLayout(DesignIndex);
const ChatPageWrapped = withSiteLayout(ChatPage);

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={HomePage} />
      <Route path={"/services"} component={ServicesPage} />
      <Route path={"/case-studies"} component={CaseStudiesPage} />
      <Route path={"/testimonials"} component={TestimonialsPage} />
      <Route path={"/blog"} component={BlogPage} />
      <Route path={"/events"} component={EventsPage} />
      <Route path={"/gallery"} component={GalleryPage} />
      <Route path={"/contact"} component={ContactPage} />
      <Route path={"/chat"} component={ChatPageWrapped} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/design"} component={DesignIndexPage} />
      <Route path={"/component-showcase"} component={ComponentShowcasePage} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
