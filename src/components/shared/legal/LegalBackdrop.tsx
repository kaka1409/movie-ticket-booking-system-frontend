"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AUTH_PROMO_SLIDES, AUTH_PROMO_IMAGE_SIZES } from "@/layouts/auth/constants";

/**
 * Cinematic backdrop for the legal document pages: the same blurred promo slideshow
 * the auth card uses, pushed behind the page at low opacity so the editorial
 * layout keeps its readability. Purely decorative — aria-hidden, no input.
 */
export default function LegalBackdrop() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveSlideIndex((previousIndex) => (previousIndex + 1) % AUTH_PROMO_SLIDES.length);
    }, 6000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {AUTH_PROMO_SLIDES.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt=""
          fill
          priority={slideIndex === 0}
          sizes={AUTH_PROMO_IMAGE_SIZES}
          className={`scale-110 object-cover blur-md transition-opacity duration-1000 ease-in-out ${
            slideIndex === activeSlideIndex ? "opacity-20" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-(--color-bg)/70" />
    </div>
  );
}
