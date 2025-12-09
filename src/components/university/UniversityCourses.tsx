"use client";

import { useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface Course {
  id: string;
  title: string;
  slug: string;
  duration?: string | null;
  tuitionMin?: number | null;
  tuitionMax?: number | null;
  currency?: string | null;
}

import { CourseCard } from "@/app/[country]/(public)/courses/components/course-card";
import { Button } from "@/components/ui/button";

interface Course {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  duration?: string | null;
  tuitionMin?: number | null;
  tuitionMax?: number | null;
  currency?: string | null;
  university?: {
    name: string;
    logo?: string | null;
  };
}

interface UniversityCoursesProps {
  courses: Course[];
  universitySlug: string;
  countrySlug?: string;
}

export function UniversityCourses({ courses, universitySlug, countrySlug = "uk" }: UniversityCoursesProps) {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-12 md:py-16 bg-white" id="courses">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
            <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-2">Courses offered</h2>
               <p className="text-slate-500">Explore items available at this university</p>
            </div>
            
             <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                    placeholder="Search courses..." 
                    className="pl-10 bg-slate-50 border-slate-200"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                    // @ts-ignore - The CourseCard expects a specific prisma type which might imply more fields, but we are passing a compatible shape for display
                    <div key={course.id} className="h-full">
                        <CourseCard course={course as any} /> 
                    </div>
                ))
            ) : (
                <div className="col-span-full text-center py-12 bg-slate-50 rounded-2xl">
                    <p className="text-slate-500">No courses found matching your search.</p>
                </div>
            )}
        </div>
        
        {courses.length > 5 && (
            <div className="mt-8 text-center">
                <Button variant="outline" className="rounded-full">View All Courses</Button>
            </div>
        )}

      </div>
    </section>
  );
}
