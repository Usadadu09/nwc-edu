import { Wallet, Home } from "lucide-react";
import Image from "next/image";

interface UniversityCostAndAccommodationProps {
  tuitionFees?: string | null;
}

export function UniversityCostAndAccommodation({ tuitionFees }: UniversityCostAndAccommodationProps) {
  return (
    <section className="py-20 bg-white" id="accommodation">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Cost of Studying Section */}
        <div className="mb-20 max-w-4xl">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 font-serif">Cost of Studying</h2>
            </div>
            {tuitionFees ? (
                <div 
                    className="prose prose-lg text-slate-600 max-w-none prose-headings:text-slate-900 border-l-4 border-green-500 pl-6 py-2"
                    dangerouslySetInnerHTML={{ __html: tuitionFees }}
                />
            ) : (
                <p className="text-slate-500 text-lg border-l-4 border-slate-200 pl-6 py-2">Tuition fee information is currently available upon request. Please contact our counselors for the most up-to-date fee structures.</p>
            )}
        </div>

        {/* Accommodation Split Card */}
        <div className="rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
            
            {/* Left Content (Dark) */}
            <div className="w-full md:w-1/2 bg-[#1a2e35] text-white p-10 md:p-16 flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-bold font-serif mb-8 text-white">Accommodation</h2>
                
                <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
                    <p>
                        There are a number of options for student residential accommodation, either privately owned or directly leased by the University. All first-year students are given priority for accommodation to ensure a smooth transition to university life.
                    </p>
                    <p>
                        Our partner universities typically offer self-catering residences. The size of accommodation varies from single bedsits to multi-occupancy flats and are all located within comfortable walking or travelling distance to the campus.
                    </p>
                    <p>
                        The flats come furnished and complete with standard kitchen facilities, high-speed internet, and 24-hour campus security for your peace of mind.
                    </p>
                </div>
            </div>

            {/* Right Image */}
            <div className="w-full md:w-1/2 relative min-h-[400px]">
                <Image 
                    src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200&auto=format&fit=crop"
                    alt="Students hanging out in accommodation"
                    fill
                    className="object-cover"
                />
            </div>

        </div>

      </div>
    </section>
  );
}
