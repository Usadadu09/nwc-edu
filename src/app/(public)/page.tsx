import { UniversityFilter } from "@/components/filters/university-filter";
import { prisma } from "@/lib/prisma";
import {
  IntakeFeature,
  HeroSlider,
  CountriesSection,
  UniversitySlider,
  AboutSection,
  AccredianSection,
  WhyChooseUs,
  EventsSection,
  BlogSection,
} from "./components";
import { RepresentativeVideoSlider } from "@/components/sections/representative-video-slider";
import { FaqSection } from "@/components/sections/faq-section";
import CallToActionBanner from "@/components/CallToActionBanner";
import { ReviewSection } from "@/components/sections/review-section";
 

const HomePage = async () => {
  const universities = await prisma.university.findMany();
  return (
    <div>
 
      <HeroSlider />
      <UniversityFilter />
      <AboutSection />
      <IntakeFeature />
      <CountriesSection />
      <UniversitySlider universities={universities} />
      <WhyChooseUs />
      <ReviewSection />
      <AccredianSection />
      <EventsSection />
      <FaqSection />
      <BlogSection />
      <RepresentativeVideoSlider />
      <CallToActionBanner />
    </div>
  );
};

export default HomePage;
