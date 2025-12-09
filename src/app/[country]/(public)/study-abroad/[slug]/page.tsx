import { prisma } from "@/lib/prisma";
import { UniversityFilter } from "@/components/filters/university-filter";
 
import { UniversitySlider } from "../../(home)/components/university-slider";
import EventsSection from "../../(home)/components/event-section";
import BlogSection from "../../(home)/components/latest-blogs";
import { FaqSection } from "@/components/sections/faq-section";
import { RepresentativeVideoSlider } from "@/components/sections/representative-video-slider";
import { ReviewSection } from "@/components/sections/review-section";
import CallToActionBanner from "@/components/CallToActionBanner";
import { StudyAbroadHero } from "../components/hero-section";
import { WhyChooseCountry } from "../components/why-choose-country";
import { PopularCourses } from "../components/popular-courses";
import { EssentialStudySection } from "../components/essential-study-section";
import { ScholarshipSection } from "../components/scholarship-section";
import { IntakeFeature } from "@/app/(public)/components";

interface PageProps {
  params: Promise<{ 
    country: string;
    slug: string;
  }>;
}

const DestinationDetailsPage = async ({ params }: PageProps) => {
  const { country, slug } = await params;
  // Capitalize slug for display (e.g., "uk" -> "UK", "usa" -> "USA", "canada" -> "Canada")
  const countryName = slug.toUpperCase() === "UK" || slug.toUpperCase() === "USA" 
    ? slug.toUpperCase() 
    : slug.charAt(0).toUpperCase() + slug.slice(1);

  const universities = await prisma.university.findMany({
    take: 10, // Limit for slider
  });

  return (
    <div className="bg-white">
      <StudyAbroadHero />
      <UniversityFilter />
      <IntakeFeature/>
      <WhyChooseCountry countryName={countryName} />
      <UniversitySlider universities={universities} />
      <PopularCourses countryName={countryName} />
      <ScholarshipSection countryName={countryName} />
      <EssentialStudySection countryName={countryName} countryCode={country} destinationSlug={slug} />
      <ReviewSection />
      <RepresentativeVideoSlider />
      <EventsSection />
      <FaqSection />
      <BlogSection />
      <CallToActionBanner />
    </div>
  );
};

export default DestinationDetailsPage;