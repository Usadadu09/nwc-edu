import type React from "react";
import type { Metadata } from "next";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Toaster } from "sonner";
import { Topbar } from "@/components/top-bar";

export const metadata: Metadata = {
  title: "Sales CRM - Dashboard",
  description: "Modern Sales CRM Interface",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className={`flex min-h-screen w-full`}>
        <AppSidebar />

        <main className="flex-1 overflow-auto">
          <Topbar />
          <div className="p-8">{children}</div>
        </main>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}
