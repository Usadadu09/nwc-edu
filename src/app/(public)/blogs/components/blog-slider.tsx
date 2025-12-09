"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const slides = [
  {
    id: 1,
    date: "30 Sep 2025",
    title: "Australia's Post-Study Work Visa for International Students",
    description: "The Australian post-study work permit, also known as the Temporary Graduate visa (subclass 485), allows international students who have completed their studies in Australia to remain in the country temporarily.",
    link: "#",
  },
  {
    id: 2,
    date: "15 Oct 2025",
    title: "Top Universities in UK for Computer Science",
    description: "Discover the leading institutions in the United Kingdom offering world-class computer science programs, research opportunities, and industry connections for aspiring tech professionals.",
    link: "#",
  },
  {
    id: 3,
    date: "01 Nov 2025",
    title: "Guide to US Student Visa Application Process",
    description: "A comprehensive step-by-step guide to navigating the F-1 student visa application process for the United States, including required documents, interview tips, and timeline.",
    link: "#",
  },
];

export function BlogSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((curr) => (curr + 1) % slides.length);
  const prev = () => setCurrent((curr) => (curr - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full  mx-auto px-8 md:px-12 py-12">
      <div className="relative bg-[#020817] rounded-sm overflow-hidden min-h-[500px] flex items-center shadow-2xl">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-100 pointer-events-none">
             <Image
                src="/pattern.svg"
                alt="Pattern"
                fill
                className="object-contain opacity-20 ml-100"
             />
             {/* Gradient Overlay for text readability */}
             <div className="absolute inset-0 bg-linear-to-r from-[#020817] via-[#020817]/80 to-transparent" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 p-8 md:p-16 max-w-4xl">
          <div className="text-slate-400 mb-4 font-medium tracking-wide">{slides[current].date}</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {slides[current].title}
          </h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-2xl">
            {slides[current].description}
          </p>
          <Button 
            className="bg-[#a3e635] hover:bg-[#8cd320] text-black font-bold rounded-xl px-8 py-6 text-base transition-transform hover:scale-105"
          >
            Read more
          </Button>
        </div>

        {/* Navigation Buttons */}
        <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 flex items-center justify-center rounded-xl shadow-lg z-20 transition-all hover:scale-110 hover:shadow-blue-600/50"
            aria-label="Previous slide"
        >
            <ChevronLeft className="w-8 h-8" />
        </button>
        
        <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 flex items-center justify-center rounded-xl shadow-lg z-20 transition-all hover:scale-110 hover:shadow-blue-600/50"
            aria-label="Next slide"
        >
            <ChevronRight className="w-8 h-8" />
        </button>

        {/* Dots */}
         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  current === idx ? "w-8 bg-blue-600" : "w-2 bg-slate-700 hover:bg-slate-600"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
         </div>
      </div>
    </div>
  );
}
