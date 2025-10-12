"use client";

import { useState } from "react";
import Navigation from '@/app/components/Navigation'
import ScrollToTopButton from '@/app/components/ScrollToTopButton'
import GurgaonHome from "./GurgaonHome";
import NoidaHome from "./NoidaHome";

export default function HomePage() {
  const [location, setLocation] = useState<"gurgaon" | "noida">("gurgaon");

  return (
    <main className="min-h-screen">
      {/* Navigation bar (with location toggle) */}
      <Navigation location={location} setLocation={setLocation} />

      {/* Dynamic home content based on selected city */}
      {location === "gurgaon" ? <GurgaonHome /> : <NoidaHome />}
      
      {/* Scroll to Top Button - appears only when footer is visible */}
      <ScrollToTopButton />
    </main>
  );
}
