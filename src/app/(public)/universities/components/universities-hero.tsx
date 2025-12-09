import Image from "next/image";
import { GradientButton } from "@/components/ui/gradient-button";

export function UniversitiesHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg"
          alt="Universities"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-900/80 via-slate-900/50 to-slate-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Find Your Dream <span className="text-primary">University</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Browse through our extensive list of top-ranked universities from around the world. 
          Filter by country, course, and more to find the perfect match for your academic goals.
        </p>

        <div className="flex justify-center">
          <GradientButton   className="min-w-[180px]">
            Explore Universities
          </GradientButton>
        </div>
      </div>
    </section>
  );
}
