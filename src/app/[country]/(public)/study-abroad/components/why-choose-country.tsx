import { GraduationCap, Globe2, Building2, CheckCircle } from "lucide-react";

interface WhyChooseCountryProps {
  countryName: string;
}

export function WhyChooseCountry({ countryName }: WhyChooseCountryProps) {
  return (
    <section className="relative w-full py-16 md:py-24 px-6 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-blue-600 uppercase bg-blue-50 px-4 py-2 rounded-full">
            Why Study Here
          </span>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-600">
              {countryName}?
            </span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Discover the benefits of studying in {countryName} and how it can shape your future career.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "World-Class Education",
              description: `Home to some of the world's top-ranking universities and innovative teaching methods.`,
              icon: GraduationCap,
              color: "blue",
            },
            {
              title: "Global Recognition",
              description: "Degrees recognized and respected by employers and institutions worldwide.",
              icon: Globe2,
              color: "emerald",
            },
            {
              title: "Cultural Diversity",
              description: "Experience a vibrant multicultural environment and meet students from around the globe.",
              icon: Building2,
              color: "purple",
            },
            {
              title: "Work Opportunities",
              description: "Post-study work visas and part-time work opportunities while you study.",
              icon: CheckCircle,
              color: "orange",
            },
            {
              title: "Research Excellence",
              description: "Access to cutting-edge research facilities and opportunities to work with experts.",
              icon: GraduationCap,
              color: "pink",
            },
            {
              title: "Student Support",
              description: "Comprehensive support services for international students to help you settle in.",
              icon: Globe2,
              color: "cyan",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-${item.color}-100 text-${item.color}-600 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
