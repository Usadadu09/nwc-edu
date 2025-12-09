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
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row h-full">
      
      {/* Left: Image Area */}
      <div className="md:w-1/3 relative min-h-[160px] md:min-h-full overflow-hidden">
        <Image 
            // Fallback image source or course thumbnail
            src={"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop"} 
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
         {/* Optional Logo overlay if desired, but sticking to clean image as per "just an image" request */}
          <div className="absolute top-0 right-0 p-3">
             <div className="bg-white/90 backdrop-blur rounded p-1 shadow-sm">
                 <Image 
                    src={"https://marketplace.canva.com/EAGSIcoid00/1/0/1600w/canva-blue-white-modern-school-logo-ZBxBTP6Lc-E.jpg"} 
                    alt="Uni Logo" 
                    width={24} height={24} className="w-6 h-6 object-contain" 
                 />
             </div>
          </div>
      </div>

      {/* Right: Content Area */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
            {/* Title */}
            <h3 className="text-lg md:text-xl font-bold text-[#1e3a8a] mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {course.title}
            </h3>
            
            {/* University & Location */}
            <div className="mb-4">
                <span className="text-[#dc2626] font-semibold text-sm block mb-0.5">
                    {course.university?.name || "University Name"}
                </span>
                <div className="flex items-start gap-1.5 text-slate-500 text-xs leading-tight">
                    <div className="mt-0.5 shrink-0 ml-0.5 text-black">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" ><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                    </div>
                    <span>Penrhyn Road, Kingston upon Thames, Surrey KT1 2EE, United Kingdom</span> {/* Placeholder location matching image */}
                </div>
            </div>
            
            {/* Metadata Badges */}
            <div className="flex flex-wrap gap-3 mb-4">
                 <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg text-blue-900 border border-blue-100">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                    <div className="flex flex-col leading-none">
                        <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-wide mb-0.5">Study Level</span>
                        <span className="text-xs font-bold">Undergraduate</span>
                    </div>
                 </div>
                  <div className="flex items-center gap-2 bg-indigo-50 px-3 py-2 rounded-lg text-indigo-900 border border-indigo-100">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <div className="flex flex-col leading-none">
                        <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wide mb-0.5">Duration</span>
                        <span className="text-xs font-bold">{course.duration || "3 Years"}</span>
                    </div>
                 </div>
            </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-2">
           <Link 
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2 border border-[#1e3a8a] text-[#1e3a8a] font-semibold rounded-lg hover:bg-[#1e3a8a] hover:text-white transition-all duration-300 text-sm"
          >
            View Details
          </Link>
        </div>

      </div>
    </div>
  );
}
