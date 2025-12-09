import Image from "next/image";
import { MapPin, Globe } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface UniversityHeroProps {
  university: {
    name: string;
    thumbnail?: string | null;
    logo?: string | null; // Make sure to pass this from page
    address?: string | null;
    website?: string | null;
    // New fields for the design - passing them as optional for now
    ranking?: string;
    established?: string;
    famousFor?: string;
    fees?: string;
  };
}

export function UniversityHero({ university }: UniversityHeroProps) {
  return (
    <div className="relative w-full bg-[#0b1215] text-white overflow-hidden min-h-[500px] flex items-center">
      
      {/* Abstract Green Shapes (Left Side) */}
      <div className="absolute left-0 top-0 bottom-0 w-1/3 overflow-hidden pointer-events-none hidden lg:block">
         <svg viewBox="0 0 400 600" className="w-full h-full text-[#bfff00] fill-current opacity-90 transform -translate-x-10 translate-y-10 scale-125">
             <path d="M50,150 L150,150 L150,50 C150,22.4 172.4,0 200,0 C227.6,0 250,22.4 250,50 L250,150 L350,150 C377.6,150 400,172.4 400,200 C400,227.6 377.6,250 350,250 L250,250 L250,350 C250,377.6 227.6,400 200,400 C172.4,400 150,377.6 150,350 L150,250 L50,250 C22.4,250 0,227.6 0,200 C0,172.4 22.4,150 50,150 Z" />
             <path d="M50,450 L150,450 L150,350 C150,322.4 172.4,300 200,300 C227.6,300 250,322.4 250,350 L250,450 L350,450 C377.6,450 400,472.4 400,500 C400,527.6 377.6,550 350,550 L250,550 L250,650 C250,677.6 227.6,700 200,700 C172.4,700 150,677.6 150,650 L150,550 L50,550 C22.4,550 0,527.6 0,500 C0,472.4 22.4,450 50,450 Z" className="opacity-50" transform="translate(-50, 200)" />
         </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 lg:pl-32">
        {/* Breadcrumb */}
        <div className="mb-8 text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Institutes / Universities
        </div>

        {/* Header Content */}
        <div className="max-w-4xl">
           <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 mb-8">
              {/* Logo Box */}
              <div className="bg-white p-4 rounded-xl w-48 h-28 flex items-center justify-center shrink-0 shadow-lg">
                 {university.logo ? (
                    <Image src={university.logo} alt={university.name} width={150} height={80} className="object-contain max-h-full" />
                 ) : (
                    <span className="text-slate-900 font-bold text-xl text-center leading-tight">{university.name}</span>
                 )}
              </div>
              
              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-serif tracking-tight">
                 {university.name}
              </h1>
           </div>

           {/* Stats Grid */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 border-t border-slate-800 pt-8 mb-8">
              <div>
                 <p className="text-slate-400 text-sm font-medium mb-1">Ranking</p>
                 <p className="text-[#bfff00] text-xl font-bold">{university.ranking || "N/A"}</p>
              </div>
              <div>
                 <p className="text-slate-400 text-sm font-medium mb-1">Established</p>
                 <p className="text-[#bfff00] text-xl font-bold">{university.established || "1900"}</p>
              </div>
              <div className="md:col-span-1">
                 <p className="text-slate-400 text-sm font-medium mb-1">Famous For</p>
                 <p className="text-[#bfff00] text-base font-bold leading-tight line-clamp-2">
                    {university.famousFor || "Excellence in Education"}
                 </p>
              </div>
               <div>
                 <p className="text-slate-400 text-sm font-medium mb-1">Fees</p>
                 <p className="text-[#bfff00] text-xl font-bold">{university.fees || "Contact for info"}</p>
              </div>
           </div>

           {/* Action / Links */}
           <div className="flex items-center gap-8">
              {university.address && (
                <div className="flex items-center gap-2 text-white font-medium hover:text-[#bfff00] transition-colors cursor-pointer">
                   <div className="p-1 rounded-full border border-white/30">
                     <MapPin className="w-3 h-3" />
                   </div>
                   <span className="text-sm underline underline-offset-4">{university.address}</span>
                </div>
              )}
               {university.website && (
                <Link 
                    href={university.website} 
                    target="_blank"
                    className="flex items-center gap-2 text-white font-medium hover:text-[#bfff00] transition-colors"
                >
                   <div className="p-1 rounded-full border border-white/30">
                     <Globe className="w-3 h-3" />
                   </div>
                   <span className="text-sm underline underline-offset-4">Visit website</span>
                </Link>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
