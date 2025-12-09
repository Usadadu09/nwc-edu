"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { FilterTabs } from "./filter-tabs";
import { FilterContent } from "./filter-content";
import { FILTER_TABS, type FilterTabType } from "@/lib/filter-config";

export function UniversityFilter() {
  const [activeTab, setActiveTab] = useState<FilterTabType>("Location");
  const router = useRouter();
  const params = useParams();
  const country = (params?.country as string) || "bd";

  const handleSearch = (value: string) => {
    console.log(`Searching in ${activeTab}:`, value);

    // Parse the filter values
    const filters: Record<string, string> = {};
    if (value) {
      value.split(",").forEach((pair) => {
        const [key, val] = pair.split(":");
        if (key && val) {
          filters[key] = val;
        }
      });
    }

    // Build search params
    const searchParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      searchParams.set(key, val);
    });

    // Navigate based on active tab
    switch (activeTab) {
      case "Location":
        // Navigate to study abroad page for selected destination
        if (filters.location) {
          const slug = filters.location.toLowerCase().replace(/\s+/g, "-");
          router.push(`/${country}/study-abroad/${slug}`);
        }
        break;

      case "University":
        // Navigate to universities listing page
        router.push(`/${country}/universities?${searchParams.toString()}`);
        break;

      case "Course":
        // Navigate to courses listing page
        router.push(`/${country}/courses?${searchParams.toString()}`);
        break;

      case "Scholarships":
        // Navigate to scholarships listing page
        router.push(`/${country}/scholarships?${searchParams.toString()}`);
        break;

      case "Event":
        // Navigate to events listing page
        router.push(`/${country}/events?${searchParams.toString()}`);
        break;

      case "Guide":
        // Navigate to AI guide page
        router.push(`/${country}/guide-me?${searchParams.toString()}`);
        break;

      case "Offer":
        // Navigate to instant offer page
        router.push(`/${country}/get-instant-offer`);
        break;

      default:
        console.warn("Unknown tab:", activeTab);
    }
  };

  return (
    <section className="w-full px-4 md:px-6 -mt-20 relative z-20">
      <div className="max-w-6xl mx-auto">
        {/* Filter Card */}
        <div className="bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-2xl shadow-2xl  border border-white/20 ring-1 ring-black/10">
          {/* Tabs */}
          <div className="p-6 border-b border-black/5">
            <FilterTabs
              tabs={FILTER_TABS}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Content */}
          <FilterContent activeTab={activeTab} onSearch={handleSearch} />
        </div>
      </div>
    </section>
  );
}
