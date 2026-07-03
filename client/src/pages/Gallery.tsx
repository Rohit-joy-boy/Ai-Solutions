import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { X } from 'lucide-react';
import { PageHeader } from '@/components/SiteLayout';

export default function Gallery() {
  const { data: galleryImages, isLoading } = trpc.gallery.list.useQuery();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const currentImage = selectedImage !== null ? galleryImages?.[selectedImage] : null;

  return (
    <>
      <PageHeader
          label="Gallery"
          title="Event moments"
          description="Scenes from our workshops, conferences, and community gatherings."
        />

      <section className="container pb-20 md:pb-28">
        {isLoading ? (
          <p className="text-muted-foreground text-center">Loading gallery...</p>
        ) : galleryImages && galleryImages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedImage(index)}
                className="group text-left aspect-[4/3] overflow-hidden border border-border bg-muted transition-colors hover:border-foreground/20"
              >
                {image.imageUrl ? (
                  <img
                    src={image.imageUrl}
                    alt={image.caption || 'Gallery image'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                    Image unavailable
                  </div>
                )}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-12">
            No gallery images available yet.
          </p>
        )}
      </section>

      {selectedImage !== null && currentImage && (
        <div
          className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            <div className="border border-border bg-card overflow-hidden">
              {currentImage.imageUrl ? (
                <img
                  src={currentImage.imageUrl}
                  alt={currentImage.caption || 'Gallery image'}
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
              ) : (
                <div className="w-full h-96 flex items-center justify-center text-muted-foreground">
                  Image unavailable
                </div>
              )}
              {currentImage.caption && (
                <p className="p-6 text-sm border-t border-border">{currentImage.caption}</p>
              )}
            </div>

            <div className="flex items-center justify-between mt-6 text-sm text-muted-foreground">
              <button
                onClick={() =>
                  setSelectedImage(
                    selectedImage === 0 ? (galleryImages?.length || 1) - 1 : selectedImage - 1
                  )
                }
                className="hover:text-foreground transition-colors"
              >
                Previous
              </button>
              <span>
                {selectedImage + 1} / {galleryImages?.length}
              </span>
              <button
                onClick={() =>
                  setSelectedImage(
                    selectedImage === (galleryImages?.length || 1) - 1 ? 0 : selectedImage + 1
                  )
                }
                className="hover:text-foreground transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
