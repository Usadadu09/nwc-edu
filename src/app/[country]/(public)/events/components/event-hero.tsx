import Image from "next/image";

export function EventHero() {
  return (
    <div className="relative w-full h-[40vh] min-h-[400px] flex items-center justify-center bg-slate-900 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
         <Image 
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200&auto=format&fit=crop"
            alt="Education Events"
            fill
            className="object-cover opacity-40"
            priority
         />
         <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
         <span className="inline-block py-1 px-3 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 backdrop-blur-sm">
            Discover Your Future
         </span>
         <h1 className="text-4xl md:text-6xl font-bold text-white font-serif mb-6 leading-tight">
            Education Fairs & Webinars
         </h1>
         <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Join our upcoming events to connect with top universities, get expert study abroad advice, and start your journey.
         </p>
      </div>
    </div>
  );
}
