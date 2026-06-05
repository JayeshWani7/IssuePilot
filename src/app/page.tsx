import React from "react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-gray-100 selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🤖</span>
            <span className="font-bold text-white text-lg tracking-wide">IssuePilot</span>
          </div>
          <div className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#installation" className="hover:text-white transition-colors">Installation</a>
          </div>
          <a
            href="https://github.com/apps/IssuePilot"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold border border-white/10 transition-all duration-200"
          >
            Get Started
          </a>
        </div>
      </nav>

      <Hero />
      <Features />
      <Footer />
    </main>
  );
}

