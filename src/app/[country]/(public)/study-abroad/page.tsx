import { StudyAbroadHero } from "./components/hero-section";
import { UniversityFilter } from "@/components/filters/university-filter";
import { StudyAbroadCountries } from "./components/countries-section";

import { UniversityLogoSlider } from "./components/university-logo-slider";
import { ReviewSection } from "./components/review-section";

import CallToActionBanner from "@/components/CallToActionBanner";
import { EventsSection, IntakeFeature } from "../(home)/components";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata = {
  title: "Study Abroad - NWC Education",
  description:
    "Explore study abroad opportunities with NWC Education. Find universities, scholarships, and get expert guidance.",
};

const StudyAbroadPage = () => {
  return (
    <main className="bg-white">
      {/* 1. Hero Section */}
      <StudyAbroadHero />

      {/* 2. Filter Section - Negative margin handled in component or here if needed */}
      <UniversityFilter />

      {/* 3. Country Section */}
      <StudyAbroadCountries />

      {/* 4. Intake Features */}
      <IntakeFeature />

      {/* 5. All Universities Logo Slider */}
      <UniversityLogoSlider />

      {/* 6. Student Review Video Slider + Google My Business Review Slider */}
      <ReviewSection />

      {/* 7. Upcoming Event */}
      <EventsSection />

      {/* 8. FAQs */}
      <FaqSection />

      {/* 9. Book free counselling CTR Section */}
      <CallToActionBanner />
    </main>
  );
};

export default StudyAbroadPage;
