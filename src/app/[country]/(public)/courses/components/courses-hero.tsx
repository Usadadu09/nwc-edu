import Image from "next/image";
import { GradientButton } from "@/components/ui/gradient-button";

export function CoursesHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
          alt="Courses"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-900/80 via-slate-900/50 to-slate-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Explore World-Class <span className="text-primary">Courses</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover thousands of programs across disciplines at top universities worldwide. 
          Find the perfect course that aligns with your career aspirations.
        </p>

        <div className="flex justify-center">
          <GradientButton className="min-w-[180px]">
            Browse Courses
          </GradientButton>
        </div>
      </div>
    </section>
  );
}
