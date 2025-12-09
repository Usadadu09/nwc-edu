import Image from "next/image";
import { Clock, DollarSign, BookOpen, ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import { Course } from "../../../../../../prisma/src/generated/prisma/browser";
 

interface CourseCardProps {
  course: Course & {
    university?: {
      name: string;
      logo?: string | null;
    };
  };
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Header with University Logo */}
      <div className="relative bg-linear-to-br from-primary/10 to-blue-50 p-6 pb-8">
        <div className="flex items-start justify-between mb-4">
          {course.university?.logo && (
            <div className="w-16 h-16 bg-white rounded-lg shadow-sm p-2 border border-slate-100">
              <Image 
                src={"https://marketplace.canva.com/EAGSIcoid00/1/0/1600w/canva-blue-white-modern-school-logo-ZBxBTP6Lc-E.jpg"} 
                alt={course.university.name || "University"} 
                width={64} 
                height={64} 
                className="w-full h-full object-contain" 
              />
            </div>
          )}
          <div className="bg-white px-3 py-1 rounded-full shadow-sm">
            <span className="text-xs font-semibold text-primary">Featured</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-2 min-h-14">
          {course.title}
        </h3>
        
        <div className="flex items-center gap-2 text-slate-600 text-sm">
          <GraduationCap className="w-4 h-4" />
          <span className="line-clamp-1">{course.university?.name || "University"}</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-1">
          {course.description || "A comprehensive program designed to equip you with essential skills and knowledge in this field. Gain practical experience and theoretical understanding."}
        </p>

        {/* Course Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-slate-50 rounded-xl">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            <div>
              <p className="text-xs text-slate-500">Duration</p>
              <p className="text-sm font-semibold text-slate-900">{course.duration || "2 Years"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-primary" />
            <div>
              <p className="text-xs text-slate-500">Tuition/Year</p>
              <p className="text-sm font-semibold text-slate-900">
                {course.tuitionMin && course.tuitionMax 
                  ? `$${(course.tuitionMin / 1000).toFixed(0)}k-${(course.tuitionMax / 1000).toFixed(0)}k`
                  : "$20k-30k"}
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Link 
          href={`/courses/${course.slug}`}
          className="flex items-center justify-between px-4 py-3 bg-primary/5 hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-300 group/btn font-semibold"
        >
          View Details
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
