"use client";

export function IntakeFeature() {
  return (
    <section
      className="relative py-14 px-4 md:px-8 overflow-hidden rounded-3xl mx-4 md:mx-8 my-8"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
        backgroundSize: "cover",
        backgroundPosition: "right center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-linear-to-r from-secondary via-secondary/80 to-secondary/40 rounded-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className=" ">
          {/* Label with red accent */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-10 bg-primary rounded-full"></div>
            <span className="text-sm font-semibold text-white uppercase tracking-wider">
              Study in the UK at Top Universities
            </span>
          </div>

          {/* Main headline */}
          <h1 className="section-title text-white">
            January 2026 Intake - Admission open!
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/90 font-medium leading-relaxed mb-8">
            Apply early to secure your place!
          </p>

          {/* CTA Button */}
          <button className="bg-primary hover:bg-primary/90 active:bg-primary/80 text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 text-lg cursor-pointer">
            Apply Now
          </button>
        </div>
      </div>
    </section>
  );
}
