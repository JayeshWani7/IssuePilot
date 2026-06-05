import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none animate-pulse-slow" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-6xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 animate-float">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Now Available in GitHub App Store
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-indigo-200">
            Learn While <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
              You Build
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-8 leading-relaxed">
            IssuePilot automatically provides high-quality learning resources, official documentation links, and architectural guidance for every GitHub issue you open.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="https://github.com/apps/IssuePilot"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2 border border-white/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Install GitHub App
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-xl font-semibold bg-gray-900 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 transition-all duration-200 text-center flex items-center justify-center"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Visual Mockup */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <div className="w-full max-w-md bg-gray-950/70 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative group">
            {/* Glossy Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-2xl pointer-events-none" />

            {/* Window bar */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs text-gray-500 font-mono ml-2">github.com/.../issues/42</span>
            </div>

            {/* Issue Details Box */}
            <div className="bg-gray-900/40 border border-indigo-500/10 rounded-xl p-4 mb-4">
              <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">Issue Opened</span>
              <h3 className="font-semibold text-white mt-2 mb-1">Implement Redis caching for session storage</h3>
              <p className="text-xs text-gray-400 font-mono">Improve application performance by storing user sessions in Redis.</p>
            </div>

            {/* AI Comment Box */}
            <div className="space-y-3 relative">
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold">
                <span className="text-base">🤖</span>
                <span>IssuePilot Bot</span>
                <span className="text-[10px] text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded">App</span>
              </div>

              <div className="text-sm space-y-3 text-gray-300 border-l-2 border-indigo-500/30 pl-3">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Skills Required</h4>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    <span className="text-[10px] bg-indigo-950/50 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">Redis</span>
                    <span className="text-[10px] bg-indigo-950/50 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">Caching</span>
                    <span className="text-[10px] bg-indigo-950/50 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">Node.js</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 py-1 border-y border-white/5">
                  <div>
                    <h4 className="text-[10px] text-gray-500 uppercase">Difficulty</h4>
                    <span className="text-xs font-medium text-yellow-400">Intermediate</span>
                  </div>
                  <div>
                    <h4 className="text-[10px] text-gray-500 uppercase">Learning Time</h4>
                    <span className="text-xs font-medium text-cyan-400">2-4 hours</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Implementation Tips</h4>
                  <ul className="list-disc list-inside text-[11px] text-gray-400 space-y-0.5 mt-1">
                    <li>Store sessions using Redis.</li>
                    <li>Set expiration policies.</li>
                    <li>Use connection pooling.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
