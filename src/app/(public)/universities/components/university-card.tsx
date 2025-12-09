import Image from "next/image";
import { MapPin, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { University } from "../../../../../prisma/src/generated/prisma/client";
 

interface UniversityCardProps {
  university: University;
}

export function UniversityCard({ university }: UniversityCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Area */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={university.thumbnail || "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg"}
          alt={university.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-700 flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-current" />
          <span>Top Ranked</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-black/60 to-transparent opacity-60" />
      </div>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col">

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {university.name}
        </h3>

        <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
          <MapPin className="w-4 h-4" />
          <span>{university.address || "United Kingdom"}</span> 
        </div>

        <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-1">
          {university.description || "A world-class institution dedicated to academic excellence and research innovation. Discover your potential here."}
        </p>

        <div className="pt-4 border-t border-slate-100 mt-auto">
          <Link 
            href={`/universities/${university.slug}`}
            className="flex items-center justify-between text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View Details
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
