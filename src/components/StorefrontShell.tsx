"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import MobileBottomNav from "@/components/MobileBottomNav";
import QueryProvider from "@/providers/QueryProvider";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

export default function StorefrontShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <SmoothScrollProvider>
      <QueryProvider>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <CartDrawer />
        <MobileBottomNav />
      </QueryProvider>
    </SmoothScrollProvider>
  );
}
