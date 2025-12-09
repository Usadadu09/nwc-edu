import {
  ArrowRight,
  MoveRight,
  Calendar,
  Clock,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { GradientButton } from "@/components/ui/gradient-button";

export default function BlogSection() {
  const newsItems = [
    {
      id: 1,
      date: "25 Sep 2025",
      readTime: "5 min read",
      title:
        "Durham University Named University of the Year for Sports and Wellbeing",
      excerpt:
        "Recognizing its outstanding dedication to student wellness and sporting excellence, Durham takes the top spot in 2025 rankings.",
      // Using a placeholder image - replace with your actual image path
      image:
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop",
      isFeatured: true,
      link: "#",
    },
    {
      id: 2,
      date: "03 Sep 2025",
      readTime: "3 min read",
      title: "NWC Education Welcomes SUN Education to Global Network",
      excerpt:
        "Expanding opportunities for students across South-East Asia through strategic partnership.",
      isFeatured: false,
      link: "#",
    },
    {
      id: 3,
      date: "22 Aug 2025",
      readTime: "4 min read",
      title: "Australian Universities Shine in THE Impact Rankings",
      excerpt: "Demonstrating leadership in driving positive global change.",
      isFeatured: false,
      link: "#",
    },
    {
      id: 4,
      date: "01 Aug 2025",
      readTime: "2 min read",
      title: "UCL Strengthens Global Standing with Top 10 Placements",
      excerpt:
        "UCL has again been recognised among the world's leading universities.",
      isFeatured: false,
      link: "#",
    },
  ];

  return (
    <section className="relative bg-slate-950 py-20 overflow-hidden">
      {/* Background Ambience - Subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-white/5 pb-8">
          <div className="max-w-2xl">
            <h2 className="section-title text-white">
              Latest <span className="text-primary">Updates</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              News, rankings, and success stories from international education.
            </p>
          </div>
          <div className="hidden md:block">
            <GradientButton className="px-6 py-2.5 text-sm group">
              View all news
              <MoveRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </GradientButton>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(180px,auto)]">
          {/* Item 1: Large Featured (2x2) with Image Thumbnail */}
          <div className="md:col-span-2 md:row-span-2 relative group rounded-3xl overflow-hidden bg-slate-900 border border-white/10 shadow-2xl">
            {/* The Image Background */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={newsItems[0].image || "/placeholder.svg"}
                alt={newsItems[0].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

            <div className="relative z-20 h-full flex flex-col justify-between p-6 md:p-8">
              <div className="flex justify-between items-start">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/10 text-white backdrop-blur-md border border-white/10">
                  Featured Story
                </span>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3 text-sm text-slate-300/80">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {newsItems[0].date}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-500" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {newsItems[0].readTime}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
                  {newsItems[0].title}
                </h3>

                <p className="text-slate-300 text-sm md:text-base mb-6 line-clamp-2 max-w-lg">
                  {newsItems[0].excerpt}
                </p>

                <div className="flex items-center gap-2 text-white font-medium text-sm group/btn cursor-pointer w-fit">
                  <span>Read Full Article</span>
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:scale-110 transition-all">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Item 2: Wide (2x1) - Cleaner Text Layout */}
          <div className="md:col-span-2 md:row-span-1 relative group rounded-3xl overflow-hidden bg-slate-900 border border-white/5 hover:border-white/10 transition-colors duration-300 p-6 md:p-8 flex flex-col justify-center">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4 text-xs font-medium uppercase tracking-wider text-primary">
                <span>News</span>
                <span className="w-px h-3 bg-slate-700"></span>
                <span className="text-slate-400">{newsItems[1].date}</span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                {newsItems[1].title}
              </h3>

              <p className="text-slate-400 text-sm line-clamp-2 mb-0 group-hover:text-slate-300 transition-colors">
                {newsItems[1].excerpt}
              </p>
            </div>

            {/* Subtle Hover Decoration */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
              <ArrowRight className="w-6 h-6 text-primary" />
            </div>
          </div>

          {/* Item 3: Small (1x1) - Minimalist */}
          <div className="md:col-span-1 md:row-span-1 relative group rounded-3xl overflow-hidden bg-slate-900 border border-white/5 hover:border-white/10 transition-all duration-300 p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium text-slate-500 mb-3 block">
                {newsItems[2].date}
              </span>
              <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-primary transition-colors">
                {newsItems[2].title}
              </h3>
            </div>

            <div className="mt-4 flex justify-end">
              <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-primary transition-colors" />
            </div>
          </div>

          {/* Item 4: Small (1x1) - Minimalist */}
          <div className="md:col-span-1 md:row-span-1 relative group rounded-3xl overflow-hidden bg-slate-900 border border-white/5 hover:border-white/10 transition-all duration-300 p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium text-slate-500 mb-3 block">
                {newsItems[3].date}
              </span>
              <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-primary transition-colors">
                {newsItems[3].title}
              </h3>
            </div>

            <div className="mt-4 flex justify-end">
              <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-primary transition-colors" />
            </div>
          </div>
        </div>

        {/* Mobile View All Button */}
        <div className="mt-10 md:hidden flex justify-center">
          <GradientButton className="w-full justify-center">
            View all news
            <MoveRight className="ml-2 w-5 h-5" />
          </GradientButton>
        </div>
      </div>
    </section>
  );
}
