import React, { useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

const partners = [
  {
    name: "North Central Door Company",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/b58917053_1.png",
  },
  {
    name: "LiftMaster",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/a1addbad9_2.png",
  },
  {
    name: "Ideal Door",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/9f257b416_3.png",
  },
  {
    name: "Chamberlain",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/086642f30_4.png",
  },
  {
    name: "International Door Association",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/3dafc7f07_5.png",
  },
  {
    name: "IDEA Accredited Door Dealer",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/f23b343b9_1.png",
  },
  {
    name: "Nextdoor Neighborhood Favorite 2021",
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/4e730749b_2.png",
  },
];

export default function PartnersCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 1 }
    }
  });

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    // Auto-scroll every 3 seconds
    const intervalId = setInterval(() => {
      scrollNext();
    }, 3000);

    return () => clearInterval(intervalId);
  }, [emblaApi, scrollNext]);

  return (
    <div className="relative w-full overflow-hidden py-8 px-4" ref={emblaRef}>
      <div className="flex touch-pan-y">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4"
          >
            <div className="h-32 flex items-center justify-center p-4 bg-white rounded-lg grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100">
              <img
                src={partner.src}
                alt={partner.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}