import { useState, useEffect, useRef } from "react";
import { X, ZoomIn, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeader } from "./SectionHeader";
import { HOMEPAGE_GALLERY } from "@/lib/portfolio-images";
import { cloudinaryUrl, cloudinarySrcSet } from "@/lib/cloudinary";

/**
 * Homepage Gallery — Shows 8 featured images across core event categories.
 * First 3 images load eagerly to prevent LCP penalties; lightbox uses native <dialog>.
 */
export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<(typeof HOMEPAGE_GALLERY)[0] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedImage) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      aria-label="Evenza event portfolio highlights"
      className="section-padding bg-section-bg"
    >
      <SectionHeader
        kicker="Proof of Work"
        title={
          <>
            Moments we&apos;ve <span className="italic text-gold">crafted</span>
          </>
        }
        sub="Real events. Real teams. Real results — from concerts and destination weddings to corporate summits and political rallies across Rajasthan and India."
      />

      {/* Featured Image Grid (8 images, one per category) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 px-4 sm:px-6">
        {HOMEPAGE_GALLERY.map((img, idx) => (
          <figure
            key={img.id}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted m-0 border border-border/60"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(img)}
              aria-label={`View enlarged photo: ${img.eventName} in ${img.location}`}
              className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <img
                src={cloudinaryUrl(img.publicId, { width: 600, height: 450 })}
                srcSet={cloudinarySrcSet(img.publicId, [400, 600, 900], { aspectRatio: 4 / 3 })}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                alt={img.alt}
                title={`${img.eventName} — ${img.location}`}
                width={600}
                height={450}
                loading={idx < 3 ? "eager" : "lazy"}
                fetchpriority={idx === 0 ? "high" : "auto"}
                decoding="async"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              {/* Readable persistent bottom bar + subtle hover zoom cue */}
              <span className="sr-only">{img.caption}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3.5 pt-8 flex flex-col justify-end"
              >
                <span className="text-[11px] font-semibold tracking-wider uppercase text-[#f3d18a]">
                  {img.category}
                </span>
                <span className="text-white text-sm font-medium leading-snug line-clamp-1">
                  {img.eventName}
                </span>
                <span className="text-white/80 text-xs">{img.location}</span>
              </span>
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
              >
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
            <figcaption className="sr-only">{img.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* View Full Portfolio CTA */}
      <div className="flex justify-center mt-10 px-4">
        <Link
          to="/portfolio"
          className="group inline-flex items-center gap-2.5 px-8 py-3.5 min-h-[48px] bg-card border-2 border-gold text-gold font-semibold rounded-full hover:bg-gold hover:text-gold-foreground transition-colors duration-200 text-sm tracking-wide uppercase"
        >
          View Our Full Portfolio
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
        </Link>
      </div>

      {/* Native Accessible <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        onCancel={() => setSelectedImage(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedImage(null);
        }}
        aria-label={selectedImage ? `Enlarged view: ${selectedImage.eventName}` : "Photo preview"}
        className="backdrop:bg-black/90 bg-transparent p-4 md:p-8 max-w-5xl w-full m-auto rounded-xl border-0 outline-none"
      >
        {selectedImage && (
          <div className="relative bg-neutral-950 rounded-2xl p-4 sm:p-6 border border-white/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 w-12 h-12 rounded-full bg-neutral-900/90 text-white hover:bg-white/20 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white z-20"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
            <figure className="m-0">
              <img
                src={cloudinaryUrl(selectedImage.publicId, { width: 1200, height: 800 })}
                alt={selectedImage.alt}
                width={1200}
                height={800}
                loading="eager"
                className="max-w-full max-h-[72vh] object-contain rounded-lg mx-auto block"
              />
              <figcaption className="text-center mt-4 text-[#f5f0e8] text-sm px-4 leading-relaxed">
                <strong className="text-[#f3d18a]">
                  {selectedImage.eventName}, {selectedImage.location}:
                </strong>{" "}
                {selectedImage.caption}
              </figcaption>
            </figure>
          </div>
        )}
      </dialog>
    </section>
  );
}
