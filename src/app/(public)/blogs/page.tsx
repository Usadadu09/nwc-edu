import { prisma } from "@/lib/prisma";
import { BlogCard } from "@/components/cards/blog-card";
import { BlogFilter } from "./components/blog-filter";
import { BlogSlider } from "./components/blog-slider";
import { RepresentativeVideoSlider } from "@/components/sections/representative-video-slider";
import CallToActionBanner from "@/components/CallToActionBanner";
import { ReviewSection } from "@/components/sections/review-section";
import { Metadata } from "next";
import Image from "next/image";
 

export const metadata: Metadata = {
  title: "Blogs & Study Guides | NWC Education",
  description: "Explore our latest articles, study guides, and news about studying abroad.",
};

type PageProps = {
  params: Promise<{ country: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function BlogsPage({ params, searchParams }: PageProps) {
  const { country } = await params;
  const resolvedSearchParams = await searchParams;
  const searchQuery = (resolvedSearchParams.search as string) || "";
  const countryFilter = (resolvedSearchParams.country as string) || "All";

  // Fetch Countries for Filter
  const countries = await prisma.country.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  // Fetch Featured Blogs (Top 3) - filtered by country
  const featuredBlogs = await prisma.blog.findMany({
    where: {
      countries: {
        some: {
          country: { slug: country }
        }
      },
      isFeatured: true
    },
    take: 3,
    orderBy: { publishedAt: "desc" },
    include: {
      countries: { include: { country: true } },
    },
  });

  // Fetch Filtered Blogs - filtered by country
  const whereClause: any = {
    AND: [
      {
        countries: {
          some: {
            country: { slug: country }
          }
        }
      },
      {
        OR: [
          { title: { contains: searchQuery, mode: "insensitive" } },
          { excerpt: { contains: searchQuery, mode: "insensitive" } },
        ],
      },
    ],
  };

  if (countryFilter !== "All") {
    whereClause.AND.push({
      countries: {
        some: {
          country: {
            name: countryFilter,
          },
        },
      },
    });
  }

  // Exclude featured blogs from the main list if needed, or just show all matching
  // For now, we show all matching the filter
  const blogs = await prisma.blog.findMany({
    where: whereClause,
    orderBy: { publishedAt: "desc" },
    include: {
      countries: { include: { country: true } },
    },
  });



  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary/5 pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
              Advice from our <br />
              experts at <span className="text-primary">NWC</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl">
              Discover comprehensive guides, expert tips, and the latest news to help you navigate your international education journey.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-primary/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Slider Section */}
      <section className="py-12 bg-background relative overflow-hidden">
         {/* Background Pattern for the section */}
         <div className="absolute inset-0 opacity-5 pointer-events-none">
            <Image
              src="/pattern.svg"
              alt="Background Pattern"
              fill
              className="object-cover"
            />
         </div>
         <div className="container mx-auto px-4 relative z-10">
            <BlogSlider />
         </div>
      </section>

      {/* Featured Blogs Section */}
      {featuredBlogs.length > 0 && (
        <section className="py-16 md:py-24 bg-slate-950 relative overflow-hidden">
           {/* Background Ambience */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Browse study guides <br />
                relevant to your interests
              </h2>
              <p className="text-slate-400 max-w-2xl">
                Curated content to help you make informed decisions about your future.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredBlogs.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog} className="h-full" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Explore Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <BlogFilter countries={countries} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
       
             
                <div key={"test"} className="group cursor-pointer">
                   <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 dark:bg-slate-800">
                      <Image
                        src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD1V7ZordrhB8ow02KScXTe6Fydckscc_B2Q&s"}
                        alt={"sdf"}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                        { "Global"}
                      </div>
                   </div>
                   <div className="space-y-3">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                        {/* {blog.title} */} Testing
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 line-clamp-2 text-sm">
                        {/* {blog.excerpt} */} Testing
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        Read Guide <span className="ml-2">→</span>
                      </div>
                   </div>
                </div>
 
            {/* ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-slate-500 text-lg">No study guides found matching your criteria.</p>
              </div>
            )} */}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewSection />

      {/* Representative Video Slider */}
      <RepresentativeVideoSlider />

      {/* CTA Banner */}
      <CallToActionBanner />
    </div>
  );
}
