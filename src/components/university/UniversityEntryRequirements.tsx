import { FileCheck } from "lucide-react";

interface UniversityEntryRequirementsProps {
  requirements: string;
}

export function UniversityEntryRequirements({ requirements }: UniversityEntryRequirementsProps) {
  return (
    <section className="py-20 bg-[#0b1215] relative overflow-hidden text-slate-300" id="requirements">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-[#bfff00]/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
         <div className="flex items-center gap-6 mb-12">
             <div className="w-16 h-16 bg-[#1a2e35] rounded-2xl flex items-center justify-center border border-white/10 shadow-lg shrink-0">
                <FileCheck className="w-8 h-8 text-[#bfff00]" />
            </div>
            <div>
                <span className="text-[#bfff00] font-semibold tracking-wider text-sm uppercase block mb-1">Admission Criteria</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white font-serif">Entry Requirements</h2>
            </div>
        </div>
        <div 
            className="prose prose-lg prose-invert max-w-none 
            prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-white
            prose-li:marker:text-[#bfff00] prose-a:text-[#bfff00]
            bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm"
            dangerouslySetInnerHTML={{ __html: requirements }}
        />
      </div>
    </section>
  );
}
