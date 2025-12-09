"use client";

// Reusing same type of static data as Featured for consistency but creating a larger list
import {  MapPin, Clock, ArrowRight, ShieldCheck, Banknote } from "lucide-react";
import ScholarshipFilter from "./scholarship-filter";

const allScholarships = [
  {
    id: 1,
    title: "British Council Women in STEM",
    university: "Various UK Universities",
    amount: "Full Tuition + Stipend",
    deadline: "31 Mar 2025",
    type: "Fully Funded",
    country: "United Kingdom",
  },
  {
    id: 2,
    title: "International Excellence Award",
    university: "University of Toronto",
    amount: "$10,000 / year",
    deadline: "15 Jan 2025",
    type: "Partial Funding",
    country: "Canada",
  },
  {
    id: 3,
    title: "Melbourne Research Scholarship",
    university: "University of Melbourne",
    amount: "$35,000 / year (Stipend)",
    deadline: "31 Oct 2024",
    type: "Stipend Only",
    country: "Australia",
  },
   {
    id: 4,
    title: "Fulbright Foreign Student Program",
    university: "USA Universities",
    amount: "Full Ride",
    deadline: "11 Oct 2024",
    type: "Fully Funded",
    country: "USA",
  },
  {
    id: 5,
    title: "Vice-Chancellor’s International Scholarship",
    university: "Macquarie University",
    amount: "AUD $10,000",
    deadline: "Rolling",
    type: "Tuition Fee Discount",
    country: "Australia",
  },
  {
    id: 6,
    title: "Chevening Scholarship",
    university: "Any UK Master's Course",
    amount: "Fully Funded",
    deadline: "07 Nov 2024",
    type: "Fully Funded",
    country: "United Kingdom",
  },
];

export default function ScholarshipList() {
  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="flex flex-col   gap-8 items-start">
            
            {/* Sidebar Filter */}
            <aside className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-24">
                <ScholarshipFilter />
            </aside>

            {/* Main List Content */}
            <div className="flex-1 w-full min-w-0">
                
                {/* List Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                        All Scholarships <span className="text-slate-400 font-medium text-lg ml-2">({allScholarships.length})</span>
                    </h2>
                    <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
                        <span>Sort by:</span>
                        <select className="border-none bg-transparent font-semibold text-slate-900 focus:ring-0 cursor-pointer">
                            <option>Latest Deadline</option>
                            <option>Highest Amount</option>
                            <option>Recently Added</option>
                        </select>
                    </div>
                </div>

                {/* List Grid */}
                <div className="space-y-4">
                    {allScholarships.map(item => (
                        <div key={item.id} className="group bg-white rounded-xl border border-slate-200 p-6 flex flex-col md:flex-row gap-6 shadow-xs hover:shadow-lg hover:border-primary/20 transition-all duration-300 relative overflow-hidden">
                            {/* Accent Line */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                     <span className="bg-blue-50 text-blue-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-blue-100">
                                        {item.type}
                                     </span>
                                     <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {item.country}
                                     </span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 font-medium mb-4">
                                    {item.university}
                                </p>

                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <Banknote className="w-4 h-4 text-green-600" />
                                        <span className="font-semibold text-slate-900">{item.amount}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-orange-500" />
                                        <span>Deadline: <span className="text-slate-900 font-medium">{item.deadline}</span></span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end md:border-l md:border-slate-100 md:pl-6">
                                <button className="w-full md:w-auto px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200 flex items-center justify-center gap-2 group/btn">
                                    View Details
                                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                 <div className="flex justify-center mt-12 gap-2">
                    <button className="px-4 py-2 text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50">Prev</button>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg shadow-sm">1</button>
                    <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900">2</button>
                    <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900">3</button>
                    <span className="px-2 py-2 text-slate-400">...</span>
                    <button className="px-4 py-2 text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Next</button>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
}
