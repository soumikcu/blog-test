import React from 'react';
import Link from 'next/link';

export default function BlogPostOne() {
  return (
    <div className="min-h-screen bg-[#131A30] text-slate-200 font-sans antialiased p-4 sm:p-12">
      <article className="max-w-2xl mx-auto border border-slate-800/60 bg-slate-900/40 p-6 sm:p-10 rounded-2xl relative shadow-xl">
        
        <Link href="/" className="text-xs font-bold text-blue-400 hover:text-blue-300 mb-8 inline-flex items-center gap-1 transition-colors">
          &lt;-- Return to Blog Feed
        </Link>
        
        <header className="mb-10 border-b border-slate-800/60 pb-6">
          <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Build Log // v1.0.0</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Building This Website From Scratch: The Return to Web Dev
          </h1>
          <div className="text-xs text-slate-500 font-medium mt-2">PUBLISHED JULY 2026</div>
        </header>

        <div className="text-sm sm:text-base text-slate-300 space-y-6 leading-relaxed">
          <p>
            Way back in 2018, I launched my very first personal presentation portfolio site using <strong className="text-slate-100">Wix</strong>. It was a useful drag-and-drop platform that worked well back then to display my early interests in computer support, system administration, and network configuration.
          </p>

          <div className="bg-slate-950/40 rounded-xl p-4 border border-slate-800/60 font-mono text-xs text-slate-400 space-y-1">
            <div><span className="text-blue-400 font-bold">2018:</span> Wix Deployment // Visual Template</div>
            <div><span className="text-emerald-400 font-bold">2026:</span> Custom Code // GitHub &amp; Next.js Ecosystem</div>
          </div>

          <p>
            Fast forward to today—relying entirely on templates wasn't going to satisfy me anymore. I wanted complete control over the application architecture, style utilities, and optimization pipelines.
          </p>
          
          <p>
            This entire space is coded completely from scratch. Working fully within an automated online node environment through <strong className="text-slate-100">GitHub Codespaces</strong>, I applied a custom stack consisting of <strong className="text-blue-400 font-mono">Next.js</strong>, <strong className="text-blue-400 font-mono">Tailwind CSS</strong>, and strict structural components. 
          </p>
          
          <p>
            Writing this clean text manually alongside modern generative AI assistance makes the overall pipeline feel exceptionally clean. No localized software configurations required—just instant, rapid git triggers.
          </p>
        </div>

      </article>
    </div>
  );
}