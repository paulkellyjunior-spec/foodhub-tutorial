"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const quickSteps = [
  { src: "/images/step1.jpeg", caption: "Open the hamburger menu (☰)." },
  { src: "/images/step2.jpeg", caption: "Go to 'Promotions' → 'Discounts'." },
  { src: "/images/step5.jpeg", caption: "Enter percentage & minimum order value." },
  { src: "/images/step13.jpeg", caption: "Tap ✓ to save your discount." },
];

const fullSteps = [
  { src: "/images/step1.jpeg", caption: "Tap the hamburger menu (☰) to open the navigation." },
  { src: "/images/step2.jpeg", caption: "Select 'Promotions' from the menu list." },
  { src: "/images/step3.jpeg", caption: "Tap 'Discounts' inside Promotions." },
  { src: "/images/step4.jpeg", caption: "Choose 'Percent' to create a percentage discount." },
  { src: "/images/step5.jpeg", caption: "Enter the discount percentage value." },
  { src: "/images/step6.jpeg", caption: "Set the minimum order value." },
  { src: "/images/step7.jpeg", caption: "Expand 'Advanced Options' for more settings." },
  { src: "/images/step8.jpeg", caption: "Set an expiry date for the discount." },
  { src: "/images/step9.jpeg", caption: "Configure start and end times for the discount." },
  { src: "/images/step10.jpeg", caption: "Select the discount type: Both, Delivery, or Pickup." },
  { src: "/images/step11.jpeg", caption: "Toggle whether it’s only available for first-time users." },
  { src: "/images/step12.jpeg", caption: "Choose the days the discount should apply." },
  { src: "/images/step13.jpeg", caption: "Tap the ✓ in the top right to save your discount." },
];

function Carousel({
  steps,
  title,
}: {
  steps: { src: string; caption: string }[];
  title: string;
}) {
  const [current, setCurrent] = useState(0);
  const thumbRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => setCurrent((p) => (p + 1) % steps.length);
  const prevSlide = () => setCurrent((p) => (p === 0 ? steps.length - 1 : p - 1));
  const goTo = (idx: number) => setCurrent(idx);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      else if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "Home") setCurrent(0);
      else if (e.key === "End") setCurrent(steps.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length]);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    const el = thumbRef.current?.querySelector<HTMLButtonElement>(
      `button[data-idx="${current}"]`
    );
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [current]);

  return (
    <div className="w-full max-w-2xl mx-auto my-10 relative">
      <h2 className="text-2xl font-bold text-center mb-4">{title}</h2>

      {/* Main image */}
      <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-lg bg-white">
        <Image
          src={steps[current].src}
          alt={`Step ${current + 1}`}
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Controls */}
      <button
        aria-label="Previous slide"
        onClick={prevSlide}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        aria-label="Next slide"
        onClick={nextSlide}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Caption */}
      <p className="text-center mt-4 text-base font-medium text-gray-800">
        Step {current + 1} of {steps.length}
      </p>
      <p className="text-center text-sm text-gray-600 mt-1">{steps[current].caption}</p>

      {/* Scrollable Thumbnails */}
      <div className="mt-4 relative">
        <div
          ref={thumbRef}
          className="flex gap-2 overflow-x-auto no-scrollbar px-1"
          role="tablist"
        >
          {steps.map((s, idx) => (
            <button
              key={`thumb-${idx}`}
              data-idx={idx}
              role="tab"
              aria-selected={idx === current}
              aria-label={`Go to step ${idx + 1}`}
              onClick={() => goTo(idx)}
              className={`relative shrink-0 w-20 h-20 rounded-lg overflow-hidden border transition
                ${idx === current ? "border-blue-600 ring-2 ring-blue-300" : "border-gray-200 hover:border-gray-400"}`}
              title={`Step ${idx + 1}`}
            >
              <Image
                src={s.src}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
              />
              <span
                className={`absolute bottom-1 right-1 text-[10px] px-1.5 py-0.5 rounded
                  ${idx === current ? "bg-blue-600 text-white" : "bg-black/60 text-white"}`}
              >
                {idx + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TutorialPage() {
  return (
    <div className="px-4 space-y-10">
      <Carousel steps={quickSteps} title="🚀 Quick Start Guide" />
      <Carousel steps={fullSteps} title="📖 Full Step-by-Step Tutorial" />
    </div>
  );
}