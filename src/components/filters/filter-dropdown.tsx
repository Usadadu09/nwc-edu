"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterDropdownProps {
  label: string;
  placeholder: string;
  options?: string[];
  dataSource?: "destinations" | "countries" | "studyLevels" | "cities" | "months" | "eventTypes";
  value: string;
  onChange: (value: string) => void;
  isMultiple?: boolean;
}

interface DynamicOption {
  id: string;
  name: string;
  slug?: string;
  flag?: string;
}

export function FilterDropdown({
  label,
  placeholder,
  options: staticOptions,
  dataSource,
  value,
  onChange,
  isMultiple = false,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dynamicOptions, setDynamicOptions] = useState<DynamicOption[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch dynamic options if dataSource is provided
  useEffect(() => {
    if (dataSource) {
      setLoading(true);
      fetch(`/api/filter-options?type=${dataSource}`)
        .then((res) => res.json())
        .then((data) => {
          setDynamicOptions(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching filter options:", error);
          setLoading(false);
        });
    }
  }, [dataSource]);

  // Determine which options to use
  const options = dataSource
    ? dynamicOptions.map((opt) => opt.name)
    : staticOptions || [];

  return (
    <div className="relative flex-1 z-10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={loading}
        className={cn(
          "w-full px-4 py-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between group",
          "bg-white/50 backdrop-blur-sm hover:bg-white/80  ",
          isOpen
            ? "border-primary ring-2 ring-primary/20 shadow-lg"
            : "border-white/20 hover:border-primary/30",
          loading && "opacity-50 cursor-not-allowed"
        )}
      >
        <span
          className={
            value ? "text-foreground font-medium" : "text-muted-foreground"
          }
        >
          {loading ? "Loading..." : value || placeholder}
        </span>
        <ChevronDown
          className={cn(
            "w-5 h-5 text-muted-foreground transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && !loading && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto p-1 animate-in fade-in zoom-in-95 duration-200">
          {options.length === 0 ? (
            <div className="px-4 py-2.5 text-sm text-muted-foreground text-center">
              No options available
            </div>
          ) : (
            options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-4 py-2.5 text-left rounded-lg transition-all duration-150 text-sm font-medium",
                  value === option  
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/80 hover:bg-black/5 hover:text-foreground"
                )}
              >
                {option}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
