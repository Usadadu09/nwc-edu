import Image from "next/image";
import { GradientButton } from "@/components/ui/gradient-button";
import Link from "next/link";

export function StudyAbroadHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg"
          alt="Study Abroad"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-900/60 via-slate-900/40 to-slate-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
          Discover Your Future <br />
          <span className="text-transparent bg-clip-text bg-linear-to-b from-pink-600 to-primary">
            Without Borders
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
          Explore top-ranked universities, scholarships, and vibrant cultures
          across the globe. Your journey to world-class education starts here.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={"/apply-now"}>
            <GradientButton className="min-w-[200px] text-lg h-14">
              Get Started
            </GradientButton>
          </Link>
          <Link
            href={"/study-abroad"}
            className="px-8 py-4 cursor-pointer rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 min-w-[200px] h-14"
          >
            View Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}
