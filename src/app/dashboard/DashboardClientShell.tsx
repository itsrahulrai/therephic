"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import DashboardSidebar from "./DashboardSidebar";

const emptySubscribe = () => () => {};

export default function DashboardClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (pathname === "/dashboard/login") return children;

  // Server-side proxy validates the session-token cookie; client just renders
  return (
    <div className="min-h-screen flex">
      <DashboardSidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-5xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
