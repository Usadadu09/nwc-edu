import { prisma } from "@/lib/prisma";
import Image from "next/image";

export async function UniversityLogoSlider() {
  const universities = await prisma.university.findMany({
    where: {
      logo: { not: null }
    },
    take: 20,
    select: {
      id: true,
      name: true,
      logo: true
    }
  });

  return (
    <section className="py-16 bg-white overflow-hidden border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
          Trusted by Top Universities
        </h2>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4">
          {universities.map((uni) => (
            <div key={uni.id} className="relative w-32 h-20 grayscale hover:grayscale-0 transition-all duration-300 shrink-0 opacity-60 hover:opacity-100">
               {uni.logo ? (
                <Image
                  src={"https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg"}
                  alt={uni.name}
                  fill
                  className="object-contain"
                />
               ) : (
                 <span className="text-sm font-bold">{uni.name}</span>
               )}
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {universities.map((uni) => (
            <div key={`${uni.id}-duplicate`} className="relative w-32 h-20 grayscale hover:grayscale-0 transition-all duration-300 shrink-0 opacity-60 hover:opacity-100">
               {uni.logo ? (
                <Image
                  src={"https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg"}
                  alt={uni.name}
                  fill
                  className="object-contain"
                />
               ) : (
                 <span className="text-sm font-bold">{uni.name}</span>
               )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
