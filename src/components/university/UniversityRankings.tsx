import { Trophy } from "lucide-react";

interface UniversityRankingsProps {
  ranking: string;
}

export function UniversityRankings({ ranking }: UniversityRankingsProps) {
  return (
    <section className="py-20 bg-white relative overflow-hidden" id="rankings">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
          
          {/* Left: Checkmark / Abstract Shape */}
          <div className="hidden lg:block w-1/3 relative">
             <div className="absolute top-0 left-0 w-full aspect-square -translate-x-1/4 -translate-y-12">
                <svg viewBox="0 0 500 500" className="w-full h-full text-[#ff0044] fill-current">
                    <path d="M150,0 L350,0 L350,120 C350,150 330,170 300,170 L150,170 C120,170 100,150 100,120 L100,0 Z" transform="rotate(-45 250 250)" />
                    <path d="M150,330 L300,330 C330,330 350,350 350,380 L350,500 L150,500 L150,380 C150,350 120,330 100,330 Z" transform="rotate(-45 250 250)" />
                    <circle cx="100" cy="250" r="40" className="text-slate-100" />
                    {/* Simplified abstract shape resembling the provided reference */}
                    <path d="M 50 150 Q 150 50 250 150 T 450 150" fill="none" stroke="currentColor" strokeWidth="80" strokeLinecap="round" className="opacity-0" /> {/* Placeholder for complex shape, using simple paths above instead */}
                </svg>
                 {/* Actual geometric construction matching the image roughly: Large red chevrons */}
                 <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-[#f90b4d] fill-current -z-10 scale-150 origin-top-left">
                    <path d="M0,0 L50,0 L120,70 L70,120 L0,50 Z" />
                    <path d="M80,100 L150,30 L200,80 L130,150 Z" />
                    {/* This is just an abstract geometric vibe */}
                 </svg>
             </div>
          </div>

          {/* Right: Content */}
          <div className="flex-1 max-w-4xl pt-8">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 font-serif mb-12">Rankings</h2>
            
            <div 
                className="prose prose-lg md:prose-xl text-slate-600 max-w-none 
                prose-headings:font-serif prose-headings:font-bold prose-headings:text-slate-900
                prose-li:marker:text-slate-900 prose-li:pl-2
                [&>ul]:space-y-4 [&>ul>li]:leading-relaxed"
                dangerouslySetInnerHTML={{ __html: ranking }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
