 

import Image from "next/image";

export default function ScholarshipHero() {
  return (
    <div className="relative bg-slate-900 overflow-hidden min-h-[500px] flex items-center">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop"
          alt="Scholarship Hero"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-slate-900/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full py-20">
        <div className="max-w-3xl">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Fund Your Study Abroad Dream with <span className="text-primary">Scholarships</span>
          </h1>
          
          <p className="text-lg text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Discover thousands of fully funded and partial scholarships from top universities worldwide. We help you find, apply, and secure the funding you need.
          </p>

        </div>
      </div>

    </div>
  );
}
