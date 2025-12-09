import { prisma } from "@/lib/prisma";
import Image from "next/image";

export async function CountriesSection() {
  const countries = await prisma.destination.findMany();

  return (
    <section className="relative py-14 px-4 md:px-8 overflow-hidden bg-muted">
      {/* Bottom-right lime green blob */}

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
                  className="group flex items-center justify-between py-6 px-0 border-b border-white/15 hover:bg-white/5   duration-200 cursor-pointer hover:scale-101  transition-all"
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
