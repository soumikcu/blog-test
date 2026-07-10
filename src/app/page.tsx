import React from 'react';
import Link from 'next/link';

export default function BlogHome() {
  return (
    <div className="min-h-screen bg-[#131A30] text-slate-200 font-sans antialiased selection:bg-blue-500 selection:text-white">
      
      {/* HUMAN & CLEAN NAVIGATION HEADER */}
      <header className="border-b border-slate-800/80 bg-[#131A30]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2 font-bold tracking-tight text-lg text-white">
            <span className="text-blue-400 font-bold">&lt;/&gt;</span> 
            Soumik's Journal
          </Link>
          <nav className="flex space-x-2 bg-slate-900/60 p-1 rounded-full border border-slate-800/60 text-xs font-semibold">
            <Link href="/" className="bg-blue-600 text-white px-4 py-1.5 rounded-full shadow-sm">Blogs</Link>
            <Link href="/about" className="text-slate-400 hover:text-slate-200 px-4 py-1.5 rounded-full transition-colors">About Me &amp; Portfolio</Link>
          </nav>
        </div>
      </header>

      {/* HUMAN HERO INTRODUCTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-blue-950/50 border border-blue-800/50 px-3 py-1 rounded-full text-xs text-blue-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Welcome to my space
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Sharing my journey through cloud, systems strategy, and modern web builds.
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
            Hi, I'm Soumik. I map out technical guides, thoughts on identity architecture, and breakdown records of what I am discovering and assembling daily.
          </p>
        </div>
      </section>

      {/* BLOG STREAM GRID */}
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
        <div className="space-y-8">
          
          {/* ARTICLE CARD */}
          <Link href="/blog/building-from-scratch" className="group block bg-slate-900/60 border border-slate-800/60 rounded-2xl p-6 sm:p-8 hover:border-blue-500/60 hover:bg-slate-900/90 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)] transition-all relative overflow-hidden">
            <div className="absolute top-0 left-0 w-[4px] h-0 bg-blue-500 group-hover:h-full transition-all duration-300" />
            
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-950/40 px-2.5 py-1 rounded border border-blue-900/30">Web Development</span>
              <span className="text-xs text-slate-500 font-medium">JULY 2026</span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors mb-3 tracking-tight">
              Building This Website From Scratch: The Return to Web Dev
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
              Sharing how I built my first portfolio site with Wix back in 2018, and how I'm now building it entirely from scratch using Next.js, Git, and AI.
            </p>
            <div className="text-xs font-bold text-blue-400 flex items-center gap-1 group-hover:underline">
              Read Article Details <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          {/* UPCOMING CARD */}
          <div className="bg-slate-900/20 border border-slate-800/40 border-dashed rounded-2xl p-6 sm:p-8 opacity-60">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-900/60 px-2.5 py-1 rounded border border-slate-800">System Log</span>
              <span className="text-xs text-slate-600">PENDING</span>
            </div>
            <h2 className="text-xl font-bold text-slate-500 mb-2 tracking-tight">
              Upcoming...
            </h2>
            <p className="text-sm text-slate-600 italic">
              Upcoming still...
            </p>
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="max-w-4xl mx-auto px-4 sm:px-8 border-t border-slate-800/40 py-8 mt-24 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Soumik Chakraborty Utsho &bull; Built with Next.js &amp; Tailwind
      </footer>

    </div>
  );
}