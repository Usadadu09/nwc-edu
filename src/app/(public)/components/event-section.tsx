import React from "react";
import { CalendarDays, Clock, MapPin, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function EventsSection() {
  // 1. Configuration Data
  // const loughboroughLogo =
  //   "https://gostudyin.com/india/wp-content/uploads/sites/3/2025/03/StudyIn-Deafult.png";
  // const studyInLogo =
  //   "https://gostudyin.com/india/wp-content/uploads/sites/3/2025/03/StudyIn-Deafult.png";

  const events = [
    {
      id: 1,
      // logo: loughboroughLogo,
      title: "Loughborough University – Law Webinar Session",
      type: "ONLINE",
      typeColor: "bg-primary", // Color for the tag
      hoverColor: "group-hover:text-primary",
      buttonColor: "bg-primary hover:bg-primary/80",
      date: "Oct 23, 2025",
      time: "11:00 - 18:00",
      location: "Online Webinar",
    },
    {
      id: 2,
      // logo: studyInLogo,
      title: "Education Fair - Tashkent Edition",
      type: "IN-PERSON",
      typeColor: "bg-primary",
      hoverColor: "group-hover:text-primary",
      buttonColor: "bg-primary hover:bg-primary/80", // Keeping buttons uniform or unique? Let's keep uniform blue/indigo for consistency, or match tag. Let's match uniform blue for primary action.
      date: "Oct 25, 2025",
      time: "11:00 - 17:00",
      location: "Tashkent, Uzbekistan",
    },
    {
      id: 3,
      // logo: studyInLogo,
      title: "Education Fair - Samarkand Edition",
      type: "IN-PERSON",
      typeColor: "bg-primary", 
      hoverColor: "group-hover:text-primary",
      buttonColor: "bg-primary hover:bg-primary/80",
      date: "Oct 27, 2025",
      time: "11:00 - 16:00",
      location: "Samarkand, Uzbekistan",
    },
  ];

  return (
    <section className="relative bg-white py-14 overflow-hidden">
      {/* 2. The Dynamic Curved Blob SVG Background */}
      <div className="absolute top-0 right-0 pointer-events-none z-0">
        <svg
          className="w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] text-blue-50/80 transform translate-x-1/4 -translate-y-1/4"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M300 0C300 0 500 50 500 250C500 450 300 500 300 500C300 500 0 450 0 250C0 50 300 0 300 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <h2 className="text-5xl   font-extrabold text-gray-900 leading-[1.1]">
            University fairs, <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80">
              webinars
            </span>
            , and open days
          </h2>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-16">
          {["Month", "Event type", "Location"].map((label, idx) => (
            <div key={idx} className="relative group">
              <select
                className="appearance-none bg-white border border-gray-200 rounded-xl py-3.5 pl-5 pr-12 text-gray-600 font-medium leading-tight 
                           focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300 cursor-pointer min-w-[180px]"
                defaultValue={label}
              >
                <option disabled>{label}</option>
                <option>Option 1</option>
                <option>Option 2</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 group-hover:text-blue-500 transition-colors">
                <ChevronDown className="h-5 w-5" />
              </div>
            </div>
          ))}
        </div>

        {/* 3. Events Grid (Mapped) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl p-1 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group flex flex-col h-full"
            >
              <div className="relative p-7 flex flex-col h-full rounded-xl bg-white">
                {/* Logo Section */}
                <div className="h-40 mb-6 flex items-start">
                  <Image
                    height={100}
                    width={250}
                    src={'/logo.svg'}
                    alt="University Logo"
                    className="size-full object-contain"
                  />
                </div>

                {/* Tag (Absolute Position) */}
                <span
                  className={`absolute top-7 right-7 inline-flex items-center justify-center ${event.typeColor} text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-sm`}
                >
                  {event.type}
                </span>

                {/* Title */}
                <h3
                  className={`text-2xl font-bold text-gray-900 mt-2 mb-6 leading-tight transition-colors ${event.hoverColor}`}
                >
                  {event.title}
                </h3>

                {/* Details */}
                <div className="space-y-3 mb-8 mt-auto">
                  <div className="flex items-center text-gray-500 text-sm font-medium">
                    <CalendarDays className="h-4 w-4 mr-3 text-gray-400" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm font-medium">
                    <Clock className="h-4 w-4 mr-3 text-gray-400" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm font-medium">
                    <MapPin className="h-4 w-4 mr-3 text-gray-400" />
                    <span>{event.location}</span>
                  </div>
                </div>

                {/* Button */}
                <button className="  w-fit bg-primary text-white py-2.5 px-3 cursor-pointer rounded font-semibold hover:bg-primary/80 transition-colors flex items-center justify-center shadow-md shadow-indigo-100">
                  View event
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
