import React from "react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-gray-950 py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-xl">🤖</span>
          <span className="font-bold text-white tracking-wide">IssuePilot</span>
          <span className="text-xs text-gray-500 font-mono">v1.0.0</span>
        </div>
        
        <p className="text-sm text-gray-500 text-center md:text-left">
          © {new Date().getFullYear()} IssuePilot. Open source under the MIT License.
        </p>

        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#installation" className="hover:text-white transition-colors">Installation</a>
          <a href="https://github.com/apps/IssuePilot" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
