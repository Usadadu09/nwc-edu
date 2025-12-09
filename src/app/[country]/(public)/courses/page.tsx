import { prisma } from "@/lib/prisma";
import { CoursesHero } from "./components/courses-hero";
import { CourseListing } from "./components/course-listing";
import { ReviewSection } from "@/components/sections/review-section";
import { FaqSection } from "@/components/sections/faq-section";
import CallToActionBanner from "@/components/CallToActionBanner";

export const metadata = {
  title: "Courses - NWC Education",
  description: "Explore world-class courses at top universities. Find your perfect program.",
};

const CoursesPage = async ({ params }: { params: Promise<{ country: string }> }) => {
  const { country } = await params;
  
  const courses = await prisma.course.findMany({
    where: {
      countries: {
        some: {
          country: { slug: country }
        }
      },
      isActive: true
    },
    include: {
      university: {
        select: {
          name: true,
          logo: true,
        },
      },
      destination: true,
    },
    orderBy: { title: "asc" },
    take: 50,
  });

  return (
    <main className="bg-white">
      {/* 1. Small Hero Section */}
      <CoursesHero />

      {/* 2. Filter Card & List of All Courses */}
      <CourseListing courses={courses} />

      {/* 3. Student Review Video Slider + Google My Business Review Slider */}
      <ReviewSection />

      {/* 4. FAQs */}
      <FaqSection />

      {/* 5. Book free counselling CTR Section */}
      <CallToActionBanner />
    </main>
  );
};

export default CoursesPage;