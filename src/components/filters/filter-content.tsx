"use client";

import type React from "react";

import { useState } from "react";

import { FilterDropdown } from "./filter-dropdown";
import { FilterTabType, getFilterConfig } from "@/lib/filter-config";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterContentProps {
  activeTab: FilterTabType;
  onSearch: (value: string) => void;
}

export function FilterContent({ activeTab, onSearch }: FilterContentProps) {
  const config = getFilterConfig(activeTab);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const handleSearch = () => {
    // Combine all filter values and pass to onSearch
    const searchQuery = Object.entries(filterValues)
      .filter(([_, value]) => value)
      .map(([key, value]) => `${key}:${value}`)
      .join(",");
    onSearch(searchQuery);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleFilterChange = (filterId: string, value: string) => {
    setFilterValues((prev) => ({
      ...prev,
      [filterId]: value,
    }));
  };

  // Special layout for "Get instant offer" tab
  if (config.showAsCard) {
    return (
      <div className="p-6 md:p-8">
        <div className="bg-linear-to-r from-yellow-50 via-green-50 to-blue-50 dark:from-yellow-900/10 dark:via-green-900/10 dark:to-blue-900/10 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-xl border border-yellow-200/30 dark:border-yellow-800/20 backdrop-blur-sm">
          <div className="relative w-56 h-56 shrink-0">
            <div className="absolute inset-0 bg-linear-to-br from-green-400 via-blue-500 to-purple-600 rounded-full shadow-2xl animate-pulse" />
            <div className="absolute inset-4 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center shadow-inner">
              <span className="text-7xl">👩‍🎓</span>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full opacity-80 animate-bounce" />
            <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-blue-400 rounded-full opacity-80 animate-bounce delay-100" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent mb-4 leading-tight">
              Get ready for the FastLane
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-2xl text-base md:text-lg leading-relaxed">
              Make your university application stress free and discover in
              minutes if you'd get into the university you've always dreamed of.
            </p>
            <button
              onClick={handleSearch}
              className={cn(
                "px-10 py-4 rounded-xl font-bold text-base transition-all duration-300",
                "bg-linear-to-r from-blue-600 via-blue-700 to-purple-700 text-white shadow-lg shadow-blue-600/30",
                "hover:shadow-2xl hover:shadow-blue-600/50 hover:scale-105 active:scale-95",
                "border-2 border-blue-500/50 relative overflow-hidden group"
              )}
            >
              <span className="relative z-10">Get started</span>
              <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 bg-linear-to-b from-background to-muted/20">
      <div className="flex flex-col md:flex-row gap-4 items-end">
        {/* Dynamic Filter Fields */}
        <div className="flex-1 flex flex-col md:flex-row gap-4 w-full">
          {config.filters.map((filter) => {
            if (filter.type === "input") {
              return (
                <div key={filter.id} className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-foreground/70 mb-2 ml-1">
                    {filter.label}
                  </label>
                  <input
                    type="text"
                    value={filterValues[filter.id] || ""}
                    onChange={(e) =>
                      handleFilterChange(filter.id, e.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    placeholder={filter.placeholder}
                    className={cn(
                      "w-full px-4 py-3.5 rounded-xl border transition-all duration-200",
                      "bg-white/80 dark:bg-black/80 backdrop-blur-sm text-foreground placeholder:text-muted-foreground",
                      "focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none focus:bg-white dark:focus:bg-black",
                      "border-border hover:border-primary/50 shadow-sm hover:shadow-md"
                    )}
                  />
                </div>
              );
            } else {
              return (
                <div key={filter.id} className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-foreground/70 mb-2 ml-1">
                    {filter.label}
                  </label>
                  <FilterDropdown
                    label={filter.label}
                    placeholder={filter.placeholder}
                    options={filter.options}
                    dataSource={filter.dataSource}
                    value={filterValues[filter.id] || ""}
                    onChange={(value) => handleFilterChange(filter.id, value)}
                    isMultiple={filter.multiple}
                  />
                </div>
              );
            }
          })}
        </div>

        {/* Search Button */}
        {config.hasSearchButton && (
          <div className="md:pb-0">
            <button
              onClick={handleSearch}
              className={cn(
                "w-full md:w-auto px-8 py-3 rounded-xl font-bold transition-all duration-300",
                "bg-linear-to-r from-primary to-primary/90  text-white shadow-lg shadow-primary/30",
                "hover:shadow-xl hover:shadow-primary/50 hover:scale-105 hover:-translate-y-0.5",
                "flex items-center justify-center gap-2 whitespace-nowrap active:scale-95 cursor-pointer"
              )}
            >
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
