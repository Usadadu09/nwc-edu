import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountryAwareLink } from "@/components/common/navbar/country-aware-link";

// Map destination names to images (since image field is missing in Destination model)
const DESTINATION_IMAGES: Record<string, string> = {
  "Australia": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "Canada": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "Ireland": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "New Zealand": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "United Kingdom": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "United States": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "USA": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
  "UK": "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg",
};

export async function StudyAbroadCountries() {
  const destinations = await prisma.destination.findMany({
    orderBy: { name: 'asc' }
  });

  console.log(destinations)

  return (
    <section className="py-20 px-4 md:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="w-12 h-1.5 bg-orange-500 mb-4"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Explore Our Destinations
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            Begin an exciting academic journey in these varied and welcoming study locations!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => {
            const image = DESTINATION_IMAGES[dest.name] || "https://www.ncuk.ac.uk/wp-content/uploads/2018/05/The-University-of-Western-Australia-Website-Header-Mobile-2023.jpg";
            
            return (
              <CountryAwareLink 
                href={`/study-abroad/${dest.slug}`} 
                key={dest.id}
                className="group relative block h-[400px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                  <p className="text-white/80 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {dest.heroSubtitle || `Discover opportunities in ${dest.name}. World-class education awaits.`}
                  </p>
                  <div className="flex items-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    Discover <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </CountryAwareLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
