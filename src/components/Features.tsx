import React from "react";

export default function Features() {
  return (
    <div className="w-full bg-gray-950/30 py-24 relative">
      {/* Decorative Glow */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 space-y-32">
        
        {/* SECTION 1: How It Works */}
        <section id="how-it-works" className="relative scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-400">
              Transform your regular GitHub issues into personalized coding classrooms in just a few simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/2 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 -translate-y-12" />

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xl mb-6 shadow-lg shadow-indigo-500/5">
                1
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Install App</h3>
              <p className="text-sm text-gray-400 max-w-[200px]">
                Add the IssuePilot app to your repositories or org.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xl mb-6 shadow-lg shadow-purple-500/5">
                2
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Open an Issue</h3>
              <p className="text-sm text-gray-400 max-w-[200px]">
                File a new task detailing the code you want to implement.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-xl mb-6 shadow-lg shadow-cyan-500/5">
                3
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Analysis</h3>
              <p className="text-sm text-gray-400 max-w-[200px]">
                Gemini 2.5 Flash reads the issue context and extracts key skills.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl mb-6 shadow-lg shadow-emerald-500/5">
                4
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Start Learning</h3>
              <p className="text-sm text-gray-400 max-w-[200px]">
                A detailed comment is posted instantly with docs and tips.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: Features Grid */}
        <section id="features" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Packed with Features
            </h2>
            <p className="text-gray-400">
              Tailored specifically to bridge the gap between building software and continuous learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-900/40 border border-white/5 rounded-2xl p-8 hover:border-indigo-500/30 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                🚀
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">AI Topic Extraction</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Uses advanced NLP via Gemini 2.5 Flash to decipher ambiguous issues, identifying core topics and required developer skills.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-900/40 border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                📚
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Official Documentation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Filters official API documentations and standard guides corresponding to the technologies detected, saving you search cycles.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-900/40 border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                ⏱️
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Time & Difficulty Estimations</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Offers high-fidelity estimations of implementation complexity and learning curves, helping maintain development pacing.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: Installation Guide */}
        <section id="installation" className="scroll-mt-24">
          <div className="bg-gradient-to-r from-indigo-950/20 via-purple-950/20 to-cyan-950/20 border border-white/5 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="text-3xl font-bold text-white">
                  Get Set Up in Minutes
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Set up IssuePilot on your own infrastructure or deploy directly as a GitHub App to Vercel.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500/15 text-indigo-400 flex items-center justify-center text-sm font-semibold">1</span>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Register GitHub App</h4>
                      <p className="text-xs text-gray-400">Go to developer settings, create a new GitHub App, and generate a private key.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/15 text-purple-400 flex items-center justify-center text-sm font-semibold">2</span>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Configure Webhooks</h4>
                      <p className="text-xs text-gray-400">Set the Webhook URL to point to <code className="text-purple-300 font-mono">/api/webhooks/github</code> on your host.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center text-sm font-semibold">3</span>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Deploy Environment Variables</h4>
                      <p className="text-xs text-gray-400">Set credentials in Vercel or your local <code className="text-cyan-300 font-mono">.env.local</code> file.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Code Snippet Box */}
              <div className="lg:col-span-6 bg-black/60 rounded-2xl p-6 border border-white/5 font-mono text-xs text-gray-400 space-y-4 shadow-inner">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-gray-500">.env.local</span>
                  <span className="text-indigo-400 font-bold uppercase tracking-wider text-[9px] bg-indigo-500/10 px-1.5 py-0.5 rounded">Setup Config</span>
                </div>
                <div className="space-y-2.5">
                  <div>
                    <span className="text-purple-400">GITHUB_APP_ID</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">123456</span>
                  </div>
                  <div>
                    <span className="text-purple-400">GITHUB_PRIVATE_KEY</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">{"\"-----BEGIN PRIVATE KEY-----\\n...\""}</span>
                  </div>
                  <div>
                    <span className="text-purple-400">GITHUB_WEBHOOK_SECRET</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">{"\"super_secret_webhook_key_here\""}</span>
                  </div>
                  <div>
                    <span className="text-purple-400">GEMINI_API_KEY</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">{"\"AIzaSy...\""}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: GitHub App Information */}
        <section id="app-info" className="border-t border-white/5 pt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                App Security & Permissions
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                IssuePilot values your repository security. We operate under the principle of least privilege, requiring only the exact read/write permissions needed to listen to issues and post responses.
              </p>
              <a
                href="https://github.com/apps/IssuePilot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-indigo-400 text-sm font-semibold hover:underline"
              >
                <span>View on GitHub</span>
                <span>→</span>
              </a>
            </div>

            <div className="bg-gray-950 border border-white/5 rounded-2xl p-6 space-y-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Required Config Settings</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-sm text-gray-300">Issues Permission</span>
                  <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded font-mono font-semibold">Read & Write</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-sm text-gray-300">Metadata Permission</span>
                  <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded font-mono font-semibold">Read-only</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-300">Subscribed Events</span>
                  <span className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2.5 py-0.5 rounded font-mono font-semibold">Issues</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
