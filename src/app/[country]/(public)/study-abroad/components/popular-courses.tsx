import { ArrowRight, BookOpen, Code, Stethoscope, Briefcase, Palette, Scale, Microscope } from "lucide-react";
import Link from "next/link";

interface PopularCoursesProps {
  countryName: string;
}

export function PopularCourses({ countryName }: PopularCoursesProps) {
  const courses = [
    { name: "Business & Management", icon: Briefcase, count: "1200+ Courses" },
    { name: "Computer Science & IT", icon: Code, count: "800+ Courses" },
    { name: "Engineering", icon: Microscope, count: "950+ Courses" },
    { name: "Health & Medicine", icon: Stethoscope, count: "600+ Courses" },
    { name: "Arts & Design", icon: Palette, count: "500+ Courses" },
    { name: "Law", icon: Scale, count: "400+ Courses" },
    { name: "Social Sciences", icon: BookOpen, count: "700+ Courses" },
    { name: "Sciences", icon: Microscope, count: "850+ Courses" },
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              Top Disciplines
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
              Popular Courses in {countryName}
            </h2>
          </div>
          <Link 
            href="#" 
            className="group flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            View All Courses
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Link
              key={index}
              href="#"
              className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 hover:border-blue-100"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                <course.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                {course.name}
              </h3>
              <p className="text-sm text-slate-500">{course.count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
