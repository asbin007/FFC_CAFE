import { useState } from "react";
import { X } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/Reveal";

const photos = [
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEoJKx27XRERuV3y3KB5gCf-8q2Z9m-rO3JRW9-JK-edX_krBDszi3n0MhwV_6xqS0c1_tn_r9dHrMpbl3uO8OW0q3qea7XylBjASM6NBGfUC5QIMjVNEoz4i0953J3UNWBrXWH6tYZPJMp=w1200",
    alt: "FFC interior — warm wooden decor",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    alt: "Latte art in a ceramic cup",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1595434091143-b375ced5fe5c?w=600&q=80",
    alt: "Milk tea served in a glass",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80",
    alt: "Friends chatting at a cafe table",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    alt: "Chocolate cake slice",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
    alt: "Cafe counter with warm lighting",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80",
    alt: "Nepali snack plate",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80",
    alt: "Cold coffee with ice",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80",
    alt: "Cappuccino with foam art",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&q=80",
    alt: "Red velvet cake",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80",
    alt: "Restaurant ambiance",
    span: "col-span-2 row-span-1",
  },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="py-16 min-h-screen">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Moments at FFC"
          subtitle="A glimpse of the food, the space, and the good times."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {photos.map((photo, i) => (
            <Reveal key={i} className={photo.span}>
              <button
                onClick={() => setLightbox(i)}
                className="w-full h-full overflow-hidden rounded-2xl md:rounded-3xl group focus:outline-none focus-visible:ring-2 focus-visible:ring-clay-400 focus-visible:ring-offset-2"
                aria-label={`View: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </button>
            </Reveal>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          <div
            className="fixed inset-0 z-50 bg-ink-900/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-paper-50/10 hover:bg-paper-50/20 text-paper-50 flex items-center justify-center transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 max-w-5xl w-full">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox - 1 + photos.length) % photos.length);
                }}
                className="hidden sm:flex w-12 h-12 rounded-full bg-paper-50/10 hover:bg-paper-50/20 text-paper-50 items-center justify-center text-2xl flex-shrink-0"
                aria-label="Previous photo"
              >
                ‹
              </button>
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].alt}
                className="max-h-[80vh] w-full object-contain rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox + 1) % photos.length);
                }}
                className="hidden sm:flex w-12 h-12 rounded-full bg-paper-50/10 hover:bg-paper-50/20 text-paper-50 items-center justify-center text-2xl flex-shrink-0"
                aria-label="Next photo"
              >
                ›
              </button>
            </div>

            <p className="absolute bottom-6 text-paper-100/70 text-sm">
              {photos[lightbox].alt} · {lightbox + 1}/{photos.length}
            </p>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Gallery;
