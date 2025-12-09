import { ArrowRight, MoveRight, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { GradientButton } from "@/components/ui/gradient-button";

export default function BlogSection() {
  const newsItems = [
    {
      id: 1,
      date: "25 Sep 2025",
      readTime: "5 min read",
      title: "Durham University Named University of the Year for Sports and Wellbeing",
      excerpt: "Durham University has been named The Times and The Sunday Times University of the Year 2025, recognizing its outstanding dedication to student wellness and sporting excellence.",
      image: "/pattern.svg", // Using pattern as placeholder if no real image
      isFeatured: true,
      link: "#",
    },
    {
      id: 2,
      date: "03 Sep 2025",
      readTime: "3 min read",
      title: "NWC Education Welcomes SUN Education to Accelerate South-East Asia Growth",
      excerpt: "SUN Education, Indonesia's leading international education agency, is now part of NWC Education's global network, expanding opportunities for students across the region.",
      isFeatured: false,
      link: "#",
    },
    {
      id: 3,
      date: "22 Aug 2025",
      readTime: "4 min read",
      title: "Australian Universities Shine in THE Impact Rankings 2025",
      excerpt: "Australian universities have demonstrated their leadership in driving positive global change.",
      isFeatured: false,
      link: "#",
    },
    {
      id: 4,
      date: "01 Aug 2025",
      readTime: "2 min read",
      title: "UCL Strengthens Global Standing with Top 10 Placements",
      excerpt: "UCL has again been recognised among the world's leading universities.",
      isFeatured: false,
      link: "#",
    },
  ];

  return (
    <section className="relative bg-slate-950 py-14 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl   font-bold text-white mb-6 tracking-tight">
              Latest <span className="text-primary">Updates</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Stay ahead with the latest news, university rankings, and success stories from the world of international education.
            </p>
          </div>
          <div className="hidden md:block">
            <GradientButton className="px-8 py-3 text-base group">
              View all news
              <MoveRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </GradientButton>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* Item 1: Large Featured (2x2) */}
          <div className="md:col-span-2 md:row-span-2 relative group rounded-4xl overflow-hidden bg-slate-900/40 border border-white/5 hover:border-primary/30 transition-all duration-500">
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-900/80 to-slate-900 z-10"></div>
            
            {/* Background Pattern/Image */}
            <div className="absolute inset-0 opacity-20 group-hover:scale-105 transition-transform duration-700">
               <Image
                  src="/pattern.svg"
                  alt="Pattern"
                  fill
                  className="object-cover opacity-50"
               />
            </div>

            <div className="relative z-20 h-full flex flex-col justify-end p-8 md:p-10">
              <div className="flex items-center gap-4 mb-4 text-sm font-medium">
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/20 backdrop-blur-md">
                  Featured
                </span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Calendar className="w-4 h-4" />
                  {newsItems[0].date}
                </span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Clock className="w-4 h-4" />
                  {newsItems[0].readTime}
                </span>
              </div>

              <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-primary transition-colors duration-300">
                {newsItems[0].title}
              </h3>
              
              <p className="text-slate-300 text-base md:text-lg mb-8 line-clamp-3 max-w-xl">
                {newsItems[0].excerpt}
              </p>

              <div className="flex items-center gap-2 text-white font-semibold group/btn cursor-pointer w-fit">
                <span className="border-b-2 border-primary pb-0.5 group-hover/btn:border-white transition-colors">Read Article</span>
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Item 2: Wide (2x1) */}
          <div className="md:col-span-2 md:row-span-1 relative group rounded-4xl overflow-hidden bg-slate-900/40 border border-white/5 hover:border-primary/30 transition-all duration-500 p-8 flex flex-col justify-center">
             <div className="absolute top-0 right-0 w-64 h-64 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <Image src="/pattern.svg" alt="Pattern" fill className="object-contain translate-x-1/3 -translate-y-1/3" />
             </div>
             
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3 text-sm text-slate-400">
                  <span className="text-primary font-medium">{newsItems[1].date}</span>
                  <span>•</span>
                  <span>{newsItems[1].readTime}</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {newsItems[1].title}
                </h3>
                
                <p className="text-slate-400 text-sm md:text-base line-clamp-2 mb-4">
                  {newsItems[1].excerpt}
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-white group-hover:text-primary transition-colors">
                  Read more <ArrowRight className="w-4 h-4" />
                </div>
             </div>
          </div>

          {/* Item 3: Small (1x1) */}
          <div className="md:col-span-1 md:row-span-1 relative group rounded-4xl overflow-hidden bg-slate-900/40 border border-white/5 hover:border-primary/30 transition-all duration-500 p-6 flex flex-col justify-between min-h-[240px]">
             <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <Image src="/pattern.svg" alt="Pattern" fill className="object-contain translate-x-1/4 translate-y-1/4" />
             </div>

             <div>
                <span className="text-xs font-bold text-primary mb-2 block">{newsItems[2].date}</span>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-primary transition-colors">
                  {newsItems[2].title}
                </h3>
             </div>
             
             <div className="mt-4">
               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                 <ArrowRight className="w-4 h-4" />
               </div>
             </div>
          </div>

          {/* Item 4: Small (1x1) */}
          <div className="md:col-span-1 md:row-span-1 relative group rounded-4xl overflow-hidden bg-slate-900/40 border border-white/5 hover:border-primary/30 transition-all duration-500 p-6 flex flex-col justify-between min-h-[240px]">
             <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <Image src="/pattern.svg" alt="Pattern" fill className="object-contain translate-x-1/4 translate-y-1/4" />
             </div>

             <div>
                <span className="text-xs font-bold text-primary mb-2 block">{newsItems[3].date}</span>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-primary transition-colors">
                  {newsItems[3].title}
                </h3>
             </div>
             
             <div className="mt-4">
               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                 <ArrowRight className="w-4 h-4" />
               </div>
             </div>
          </div>

        </div>

        {/* Mobile View All Button */}
        <div className="mt-12 md:hidden flex justify-center">
            <GradientButton className="w-full justify-center">
              View all news
              <MoveRight className="ml-2 w-5 h-5" />
            </GradientButton>
        </div>
      </div>
    </section>
  );
}
