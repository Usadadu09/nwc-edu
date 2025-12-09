"use client";

import {
  LayoutDashboard,
  Globe,
  GraduationCap,
  BookOpen,
  Award,
  Calendar,
  FileText,
  HelpCircle,
  MessageSquare,
  MapPin,
  Settings,
  Users,
  FolderTree,
  Building2,
  Briefcase,
  BadgeCheck,
  PlayCircle,
  Star,
  ClipboardList,
  CalendarRange,
  Wrench,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface MenuItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Content Management",
    icon: FolderTree,
    url: "#",
    children: [
      {
        title: "Global Offices",
        url: "/dashboard/global-offices",
        icon: Building2,
      },
      {
        title: "Countries",
        url: "/dashboard/countries",
        icon: MapPin,
      },
      {
        title: "Destinations",
        url: "/dashboard/destinations",
        icon: Globe,
      },
      {
        title: "Essential Studies",
        url: "/dashboard/essentials",
        icon: FileText,
      },
      {
        title: "Services",
        url: "/dashboard/services",
        icon: ClipboardList,
      },
      {
        title: "Accreditations",
        url: "/dashboard/accreditations",
        icon: BadgeCheck,
      },
      {
        title: "Careers",
        url: "/dashboard/careers",
        icon: Briefcase,
      },
      {
        title: "Representative Videos",
        url: "/dashboard/representative-videos",
        icon: PlayCircle,
      },
      {
        title: "Intake Pages",
        url: "/dashboard/intake-pages",
        icon: CalendarRange,
      },
      {
        title: "University Details",
        url: "/dashboard/university-details",
        icon: Wrench,
      },
    ],
  },
  {
    title: "Universities",
    url: "/dashboard/universities",
    icon: GraduationCap,
  },
  {
    title: "Courses",
    url: "/dashboard/courses",
    icon: BookOpen,
  },
  {
    title: "Scholarships",
    url: "/dashboard/scholarships",
    icon: Award,
  },
  {
    title: "Events",
    url: "/dashboard/events",
    icon: Calendar,
  },
  {
    title: "Blogs",
    url: "/dashboard/blogs",
    icon: FileText,
  },
  {
    title: "FAQs",
    url: "/dashboard/faqs",
    icon: HelpCircle,
  },
  {
    title: "Testimonials",
    url: "/dashboard/testimonials",
    icon: MessageSquare,
  },
  {
    title: "Users",
    url: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (url: string) => {
    if (url === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(url);
  };

  return (
    <Sidebar className="border-r border-border bg-linear-to-b from-background to-muted/20">
      <SidebarHeader className="border-b border-border bg-linear-to-r from-primary/5 to-primary/10 p-4">
        <Link href="/">
 
          <Image src="/logo.svg" alt="Logo" width={100} height={50} />
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-2 py-4">
        {menuItems.map((item) => {
          const hasChildren = item.children && item.children.length > 0;
          const active = isActive(item.url);

          if (hasChildren) {
            return (
              <SidebarGroup key={item.title}>
                <SidebarGroupLabel className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {item.title}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.children!.map((child) => (
                      <SidebarMenuItem key={child.title}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive(child.url)}
                          className={cn(
                            "gap-3 rounded-lg transition-all hover:bg-primary/5",
                            isActive(child.url) &&
                              "bg-primary/10 text-primary font-medium shadow-sm"
                          )}
                        >
                          <Link href={child.url}>
                            <child.icon className="h-4 w-4" />
                            <span>{child.title}</span>
                            {child.badge && (
                              <Badge
                                variant="secondary"
                                className="ml-auto text-xs"
                              >
                                {child.badge}
                              </Badge>
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            );
          }

          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={active}
                className={cn(
                  "gap-3 rounded-lg transition-all hover:bg-primary/5",
                  active && "bg-primary/10 text-primary font-medium shadow-sm"
                )}
              >
                <Link href={item.url}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarContent>
      <SidebarFooter className="border-t border-border bg-muted/30 p-4">
        <div className="flex items-center gap-3 rounded-lg bg-background/50 p-3 backdrop-blur-sm">
          <Avatar className="h-9 w-9 ring-2 ring-primary/20">
            <AvatarImage
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
              alt="Admin"
              className="object-cover"
            />
            <AvatarFallback className="bg-linear-to-br from-primary to-primary/80 text-primary-foreground">
              AD
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-sm font-semibold truncate">
              Administrator
            </span>
            <span className="text-xs text-muted-foreground truncate">
              Admin Access
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
