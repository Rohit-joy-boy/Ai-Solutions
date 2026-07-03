import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <p className="section-label mb-4">Error 404</p>
        <h1 className="font-display text-6xl md:text-7xl mb-4">Page not found</h1>
        <p className="text-muted-foreground leading-relaxed mb-10">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <Button onClick={() => setLocation("/")} variant="outline">
          <ArrowLeft className="size-4 mr-2" />
          Back to home
        </Button>
      </div>
    </div>
  );
}
