"use client";

import { AnimatePresence } from "framer-motion";
import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import ImageLightbox from "@/components/ui/ImageLightbox";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/gallery";

/** Grid placement per image (by index): 2 columns on mobile, 12 on md+. */
const spans = [
  "col-span-2 row-span-2 md:col-span-7 md:row-span-4",
  "col-span-1 row-span-2 md:col-span-5 md:row-span-3",
  "col-span-1 row-span-2 md:col-span-5 md:row-span-3",
  "col-span-1 row-span-2 md:col-span-4 md:row-span-2",
  "col-span-1 row-span-2 md:col-span-3 md:row-span-2",
  "col-span-2 row-span-2 md:col-span-5 md:row-span-3",
  "col-span-2 row-span-2 md:col-span-7 md:row-span-3",
];

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <section id="gallery" className="section-pad overflow-hidden">
      <div className="container-site">
        <SectionHeading
          eyebrow="Studio Gallery"
          lines={["A look inside."]}
          description="Light, space and the small moments that make a session feel considered."
          className="mb-14"
        />

        <ul className="grid auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[12rem] md:auto-rows-[7rem] md:grid-cols-12 md:gap-4 lg:auto-rows-[8.5rem]">
          {galleryImages.map((image, index) => (
            <li key={image.src} className={spans[index]}>
              <Reveal delay={(index % 2) * 0.1} y={36} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open image: ${image.caption}`}
                  className="group relative block h-full w-full overflow-hidden bg-sand"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 55vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.07]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <span className="eyebrow">{image.caption}</span>
                    <Maximize2 size={16} strokeWidth={1.5} />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {openIndex !== null ? (
          <ImageLightbox
            images={galleryImages}
            index={openIndex}
            onClose={close}
            onChange={setOpenIndex}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
