import { prisma } from "@/lib/prisma";
import { EventHero } from "./components/event-hero";
import { UpcomingEventsGrid } from "./components/upcoming-events-grid";
import { WhyAttendSection } from "./components/why-attend-section";
import { EventRegistrationForm } from "./components/event-registration-form";
import { PastEventsSection } from "./components/past-events-section";
import { FaqSection } from "@/components/sections/faq-section";
import { RepresentativeVideoSlider } from "@/components/sections/representative-video-slider";
import CallToActionBanner from "@/components/CallToActionBanner";

export const metadata = {
  title: "Events - NWC Education",
  description: "Join our education fairs, webinars, and university events. Connect with top institutions worldwide.",
};

const EventsPage = async ({ params }: { params: Promise<{ country: string }> }) => {
  const { country } = await params;
  const now = new Date();

  // Get all upcoming events - filtered by country
  const upcomingEvents = await prisma.event.findMany({
    where: {
      countries: {
        some: {
          country: { slug: country }
        }
      },
      startDate: { gte: now },
    },
    orderBy: { startDate: "asc" },
    take: 12,
  });

  return (
    <main className="bg-white">
      {/* 1. Hero Section (Replaces Slider) */}
      <EventHero />

      {/* 2. Upcoming Events Grid with Filters */}
      <UpcomingEventsGrid events={upcomingEvents} />

      {/* 3. Why Attend Section */}
      <WhyAttendSection />

      {/* 4. Registration Form (Replaces CTA) */}
      <EventRegistrationForm />

      {/* 5. Past Event Card Box */}
      <PastEventsSection />

      {/* 6. FAQ */}
      <FaqSection />

      {/* 7. Representative Review Video Slider Testimonials */}
      <RepresentativeVideoSlider />

      {/* 8. Book free counselling CTR Section */}
      <CallToActionBanner />
    </main>
  );
};

export default EventsPage;