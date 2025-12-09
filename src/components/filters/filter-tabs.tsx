"use client";

import { FILTER_TABS, FilterTabType } from "@/lib/filter-config";
import { cn } from "@/lib/utils";
import {
  MapPin,
  GraduationCap,
  BookOpen,
  Award,
  Calendar,
  Sparkles,
  Tag,
} from "lucide-react";

interface FilterTabsProps {
  tabs: typeof FILTER_TABS;
  activeTab: FilterTabType;
  onTabChange: (tab: FilterTabType) => void;
}

const TAB_ICONS: Record<FilterTabType, React.ElementType> = {
  Location: MapPin,
  University: GraduationCap,
  Course: BookOpen,
  Scholarships: Award,
  Event: Calendar,
  Guide: Sparkles,
  Offer: Tag,
};

export function FilterTabs({ tabs, activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center gap-2 px-2 sm:px-4">
        {tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap group",
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/25 scale-105"
                  : "bg-white/50 hover:bg-white text-muted-foreground hover:text-foreground border border-transparent hover:border-border/50"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 transition-transform duration-300",
                  isActive ? "scale-110" : "group-hover:scale-110"
                )}
              />
              <span>{tab.label}</span>
              
              {tab.badge && (
                <span
                  className={cn(
                    "ml-1 text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-accent/10 text-accent"
                  )}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
