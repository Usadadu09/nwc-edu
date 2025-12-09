import { prisma } from "@/lib/prisma";
import { FeaturedEventSlider } from "./components/featured-event-slider";
import { UpcomingEventsGrid } from "./components/upcoming-events-grid";
import { WhyAttendSection } from "./components/why-attend-section";
import { EventRegistrationCTA } from "./components/event-registration-cta";
import { PastEventsSection } from "./components/past-events-section";
import { FaqSection } from "@/components/sections/faq-section";
import { RepresentativeVideoSlider } from "@/components/sections/representative-video-slider";
import CallToActionBanner from "@/components/CallToActionBanner";

export const metadata = {
  title: "Events - NWC Education",
  description: "Join our education fairs, webinars, and university events. Connect with top institutions worldwide.",
};

const EventsPage = async ({ params }: { params: { country: string } }) => {
  const now = new Date();

  // Get featured upcoming events for slider - filtered by country
  const featuredEvents = await prisma.event.findMany({
    where: {
      countries: {
        some: {
          country: { slug: params.country }
        }
      },
      startDate: { gte: now },
      isFeatured: true,
    },
    orderBy: { startDate: "asc" },
    take: 3,
  });

  // Get all upcoming events - filtered by country
  const upcomingEvents = await prisma.event.findMany({
    where: {
      countries: {
        some: {
          country: { slug: params.country }
        }
      },
      startDate: { gte: now },
    },
    orderBy: { startDate: "asc" },
    take: 12,
  });

  return (
    <main className="bg-white">
      {/* 1. Featured Event Slider with Countdown */}
      {featuredEvents.length > 0 && (
        <FeaturedEventSlider events={featuredEvents} />
      )}

      {/* 2. Upcoming Events Grid with Filters */}
      <UpcomingEventsGrid events={upcomingEvents} />

      {/* 3. Why Attend Section */}
      <WhyAttendSection />

      {/* 4. CTR to Register Event */}
      <EventRegistrationCTA />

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