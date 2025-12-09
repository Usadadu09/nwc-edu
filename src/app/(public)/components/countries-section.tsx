import { prisma } from "@/lib/prisma";
import Image from "next/image";

export async function CountriesSection() {
  const countries = await prisma.destination.findMany();

  return (
    <section
      className="relative py-14 px-4 md:px-8 overflow-hidden bg-primary"
    >
      {/* Top-right lime green blob */}
      <svg
        className="absolute top-8 right-0 w-80 h-80 pointer-events-none"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M250 50 Q350 100 350 200 Q300 300 200 350 Q100 300 80 200 Q50 100 150 50 Q200 20 250 50Z"
          fill="#ADFF2F"
          opacity="0.9"
        />
      </svg>

      {/* Blue outline geometric shapes on right */}
      <svg
        className="absolute top-32 right-20 w-96 h-full pointer-events-none"
        viewBox="0 0 300 600"
        fill="none"
      >
        <path
          d="M100 100 L200 150 L200 250 L100 300 Z"
          stroke="#1E40AF"
          strokeWidth="2"
          opacity="0.6"
        />
        <path
          d="M150 250 Q200 300 180 380 Q140 420 100 400"
          stroke="#1E40AF"
          strokeWidth="2"
          opacity="0.5"
        />
        <path
          d="M200 400 L250 450 L220 520 L170 480 Z"
          stroke="#1E40AF"
          strokeWidth="2"
          opacity="0.6"
        />
      </svg>

      {/* Bottom-right lime green blob */}
      <svg
        className="absolute bottom-0 right-32 w-64 h-64 pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        <path
          d="M150 20 Q220 50 240 120 Q250 180 200 240 Q120 280 80 240 Q40 180 60 120 Q80 50 150 20Z"
          fill="#ADFF2F"
          opacity="0.85"
        />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-5xl md:text-6xl  font-serif font-bold text-white mb-16 leading-tight tracking-tight">
          Start your journey with the right destination — and the right advice
        </h2>
        <div className="grid md:grid-cols-2 gap-16  ">
          {/* Left side - Heading and countries list */}
          <div>
            <div className="space-y-0 border-t border-white/15">
              {countries.map((country) => (
                <div
                  key={country.id}
                  className="group flex items-center justify-between py-6 px-0 border-b border-white/15 hover:bg-white/5 transition-colors duration-200 cursor-pointer"
                >
                  <span className="text-2xl md:text-3xl font-serif font-bold text-white">
                    {country.name}
                  </span>
                  <svg
                    className="w-7 h-7 text-white group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative flex justify-center items-center">
            <div className="w-full max-w-lg aspect-3/4 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20">
              <Image
                width={500}
                height={650}
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/big-ben-london-clock-tower-cYrVXCoDPlfxmSHPHMcbXvFzEvhgXn.jpg"
                alt="Big Ben clock tower in London"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
