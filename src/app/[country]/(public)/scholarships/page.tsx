 
import { FaqSection } from "@/components/sections/faq-section";
import { RepresentativeVideoSlider } from "@/components/sections/representative-video-slider";
import { ReviewSection } from "@/components/sections/review-section";
import CallToActionBanner from "@/components/CallToActionBanner";
import ScholarshipHero from "./components/scholarship-hero";
import FeaturedScholarshipSlider from "./components/featured-scholarship-slider";
import ScholarshipList from "./components/scholarship-list";
import HowToApplySteps from "./components/how-to-apply-steps";

export default function ScholarshipPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <ScholarshipHero />

      {/* Featured Scholarships Slider */}
      <FeaturedScholarshipSlider />

      {/* List of All Scholarships with Filter */}
      <ScholarshipList />

      {/* How to Apply Steps */}
      <HowToApplySteps />

      {/* Student & Google Reviews */}
      <ReviewSection />

      {/* FAQs */}
      <FaqSection />

      {/* Representative Video Slider */}
      <RepresentativeVideoSlider />

      {/* CTA Section */}
      <CallToActionBanner />
    </div>
  );
}
