import React from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  ChevronDown,
  Calendar,
} from "lucide-react";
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
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <h2 className="section-title">
            University fairs, <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80">
              webinars
            </span>
            , and open days
          </h2>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center w-full   mx-auto bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden mb-6">
          {/* 1. Location Select */}
          <div className="relative flex-1 group hover:bg-gray-50 transition-colors">
            <select
              className="w-full appearance-none bg-transparent py-4 pl-6 pr-12 text-gray-700 font-medium cursor-pointer focus:outline-none"
              defaultValue=""
            >
              <option value="" disabled hidden>
                Location
              </option>
              <option>United Kingdom</option>
              <option>USA</option>
              <option>Canada</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              {/* Changed Calendar to MapPin for semantic meaning */}
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-200"></div>

          {/* 2. City Select */}
          <div className="relative flex-1 group hover:bg-gray-50 transition-colors">
            <select
              className="w-full appearance-none bg-transparent py-4 pl-6 pr-12 text-gray-700 font-medium cursor-pointer focus:outline-none"
              defaultValue=""
            >
              <option value="" disabled hidden>
                City
              </option>
              <option>London</option>
              <option>Manchester</option>
              <option>Birmingham</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 group-hover:text-blue-500 transition-colors">
              <ChevronDown className="h-5 w-5" />
            </div>
          </div>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-200"></div>

          {/* 3. Study Destination Select */}
          <div className="relative flex-1 group hover:bg-gray-50 transition-colors">
            <select
              className="w-full appearance-none bg-transparent py-4 pl-6 pr-12 text-gray-700 font-medium cursor-pointer focus:outline-none"
              defaultValue=""
            >
              <option value="" disabled hidden>
                Study Destination
              </option>
              <option>Oxford University</option>
              <option>Harvard University</option>
              <option>University of Toronto</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 group-hover:text-blue-500 transition-colors">
              <ChevronDown className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* 3. Events Grid (Mapped) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl p-1 border border-gray-300 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group flex flex-col h-full"
            >
              <div className="relative p-7 flex flex-col h-full rounded-xl bg-white">
                {/* Logo Section */}
                <div className="h-40 mb-6 flex items-start">
                  <Image
                    height={100}
                    width={250}
                    src={"/logo.svg"}
                    alt="University Logo"
                    className="size-full object-contain"
                  />
                </div>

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
