import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ApplyNowForm } from "@/components/ApplyNowForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Metadata } from "next";

type PageProps = {
  params: Promise<{
    country: string;
    office_slug: string;
  }>;
};

async function getOfficeData(officeSlug: string) {
  // Static data map
  const staticOffices: Record<string, any> = {
    london: {
      id: "uk-london",
      name: "London Office",
      slug: "london",
      subtitle: "Headquarters",
      email: "london@nwcedu.com",
      phone: "+44 20 1234 5678",
      address: "123 Oxford Street, London, UK",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.905020520624!2d-0.14256388422971277!3d51.51490287963625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ad554c335c1%3A0xda2164b934c67c1a!2sOxford%20St%2C%20London%2C%20UK!5e0!3m2!1sen!2sbd!4v1645524021200!5m2!1sen!2sbd",
      content: "<p>Welcome to our London Headquarters. We provide full study abroad support for UK universities.</p>",
      openingHours: {
          monday: { open: "09:00", close: "17:00" },
          tuesday: { open: "09:00", close: "17:00" },
          wednesday: { open: "09:00", close: "17:00" },
          thursday: { open: "09:00", close: "17:00" },
          friday: { open: "09:00", close: "17:00" },
      },
      countries: [{ country: { name: "United Kingdom", id: "uk" } }]
    },
    dubai: {
        id: "uae-dubai",
        name: "Dubai Office",
        slug: "dubai",
        subtitle: "Middle East Hub",
        email: "dubai@nwcedu.com",
        phone: "+971 4 123 4567",
        address: "Dubai International Academic City",
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.700574164319!2d55.39485831500646!3d25.122600983930814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f66c91a3cf131%3A0x9d11a84f50106e22!2sDubai%20International%20Academic%20City!5e0!3m2!1sen!2sbd!4v1645524090000!5m2!1sen!2sbd",
        content: "<p>Our Dubai office serves students across the Middle East looking to study globally.</p>",
        openingHours: {
           sunday: { open: "10:00", close: "18:00" },
           monday: { open: "10:00", close: "18:00" },
           tuesday: { open: "10:00", close: "18:00" },
           wednesday: { open: "10:00", close: "18:00" },
           thursday: { open: "10:00", close: "18:00" },
       },
       countries: [{ country: { name: "United Arab Emirates", id: "uae" } }]
    },
    dhaka: {
        id: "bd-dhaka",
        name: "Dhaka Office",
        slug: "dhaka",
        subtitle: "Bangladesh Regional Office",
        email: "dhaka@nwcedu.com",
        phone: "+880 2 1234 5678",
        address: "Gulshan 2, Dhaka, Bangladesh",
         mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.5983461158525!2d90.41117651543162!3d23.79730078456627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f70deb73%3A0x30c36498f9c24613!2sGulshan%202%2C%20Dhaka%201212!5e0!3m2!1sen!2sbd!4v1645524140000!5m2!1sen!2sbd",
        content: "<p>Expert counseling for Bangladeshi students aspiring to study abroad.</p>",
        openingHours: {
           saturday: { open: "10:00", close: "19:00" },
           sunday: { open: "10:00", close: "19:00" },
           monday: { open: "10:00", close: "19:00" },
           tuesday: { open: "10:00", close: "19:00" },
           wednesday: { open: "10:00", close: "19:00" },
           thursday: { open: "10:00", close: "19:00" },
       },
       countries: [{ country: { name: "Bangladesh", id: "bd" } }]
    }
  };

  const office = staticOffices[officeSlug];

  if (!office) {
    return null;
  }
  
  // Return in the structure expected by the component
  return { 
      office, 
      country: office.countries[0].country 
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { office_slug } = await params;
  const data = await getOfficeData(office_slug);

  if (!data) {
    return {
      title: "Office Not Found",
    };
  }

  const { office, country } = data;

  return {
    title: office.metaTitle || `${office.name} - ${country?.name || "Global Office"} | NWC Education`,
    description:
      office.metaDescription ||
      `Visit NWC Education office in ${office.name}, ${country?.name || "your region"}. Expert study abroad consultation services.`,
    keywords: office.metaKeywords || undefined,
  };
}

export default async function GlobalOfficePage({ params }: PageProps) {
  const { office_slug } = await params;
  console.log("🔍 Visiting Global Office Page:", office_slug);
  
  const data = await getOfficeData(office_slug);
  console.log("📊 Office Data Found:", data ? "Yes" : "No");

  if (!data) {
    console.log("❌ Office not found in DB for slug:", office_slug);
    notFound();
  }

  const { office, country } = data;

  // Parse opening hours if available
  const openingHours = office.openingHours as Record<string, any> | null;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      {/* Hero Section */}
      <section className="relative bg-background border-b border-border/40">
        <div className="absolute inset-0 bg-linear-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {country && (
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full mb-6 transition-colors hover:bg-primary/20">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-semibold tracking-wide uppercase">{country.name}</span>
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 tracking-tight leading-tight">
              {office.name}
            </h1>
            {office.subtitle && (
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
                {office.subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Content - 2/3 width */}
            <div className="lg:col-span-2 space-y-8">
              {/* Office Information Card */}
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Best Study Abroad and Education Consultants in {office.name}
                </h2>

                {office.content ? (
                  <div
                    className="prose prose-lg max-w-none text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: office.content }}
                  />
                ) : (
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p>
                      NWC {office.name} is the leading study abroad and education consultant in{" "}
                      {office.name}{country ? `, ${country.name}` : ""}. We are dedicated to helping you make your
                      dream of studying abroad a reality. As trusted UK consultants, visit our{" "}
                      {office.name} office today and book a free UK consultation to begin your
                      journey.
                    </p>
                  </div>
                )}
              </div>

              {/* Contact Information */}
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-foreground mb-6">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {office.address && (
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Address</h4>
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {office.address}
                        </p>
                      </div>
                    </div>
                  )}

                  {office.email && (
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Email</h4>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {office.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {office.phone && (
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                        <a
                          href={`tel:${office.phone}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {office.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {openingHours && (
                    <div className="flex items-start gap-4 md:col-span-2">
                      <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                      <div className="w-full">
                        <h4 className="font-semibold text-foreground mb-3">Opening Hours</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                          {Object.entries(openingHours).map(([day, hours]) => {
                            let displayHours = "";
                            if (
                              typeof hours === "object" &&
                              hours !== null &&
                              "open" in hours &&
                              "close" in hours
                            ) {
                              // @ts-ignore
                              displayHours = `${hours.open} - ${hours.close}`;
                            } else {
                              displayHours = String(hours);
                            }

                            return (
                              <div
                                key={day}
                                className="flex justify-between items-center py-1 border-b border-border/40 last:border-0"
                              >
                                <span className="font-medium capitalize text-muted-foreground">
                                  {day}
                                </span>
                                <span className="font-semibold text-foreground">
                                  {displayHours}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Study Abroad Services */}
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-foreground mb-6">
                  Study Abroad Consultants Services in {office.name}
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  When it comes to pursuing higher education abroad, finding the best study abroad
                  consultants is crucial for a smooth and hassle-free process. NWC {office.name}{" "}
                  stands out as the best study abroad consultant in {office.name}, offering expert
                  guidance, seamless application processes, and visa assistance for students
                  aspiring to study in top universities worldwide.
                </p>

                <h4 className="text-lg font-semibold text-foreground mb-4">
                  Why Choose NWC {office.name}?
                </h4>
                
                <p className="text-muted-foreground mb-6">
                  As a trusted name in education consultancy in {office.name}, NWC {office.name}{" "}
                  provides comprehensive support to students who dream of studying in the UK,
                  Canada, Malaysia, and other top study destinations. Our study abroad consultancy
                  services cover every step, from university selection to visa application,
                  ensuring a smooth transition to international education.
                </p>

                <h4 className="text-lg font-semibold text-foreground mb-4">
                  Our Study Abroad Services Include:
                </h4>
                
                <ul className="space-y-3">
                  {[
                    "University and Course Selection",
                    "Application and Admission Assistance",
                    "Scholarship Guidance",
                    "Visa Consultation",
                    "Accommodation and Travel Assistance",
                    "Post-Arrival Support",
                  ].map((service, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <span className="text-muted-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Map Section */}
              {office.mapEmbedUrl && (
                <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                  <h3 className="text-xl font-bold text-foreground mb-6">Location Map</h3>
                  <div className="aspect-video rounded-xl overflow-hidden">
                    <iframe
                      src={office.mapEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${office.name}`}
                    />
                  </div>
                  {office.address && (
                    <div className="mt-4">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          office.address
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline"
                      >
                        <MapPin className="w-4 h-4" />
                        Get Directions
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Top Study Destinations */}
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-foreground mb-6">
                  Top Study Abroad Consultants in {office.name}
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  NWC {office.name} is recognized as one of the top study abroad consultants in{" "}
                  {country?.name || "the region"}, specializing in helping students secure admissions to
                  prestigious universities in the UK, Australia, Canada, and beyond.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {["UK", "Australia", "Canada", "USA", "Denmark", "Sweden"].map((dest) => (
                    <div
                      key={dest}
                      className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center hover:bg-primary/10 transition-colors duration-300"
                    >
                      <span className="font-semibold text-foreground">{dest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar - Apply Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ApplyNowForm
                  countryId={country?.id}
                  officeSlug={office.slug}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
