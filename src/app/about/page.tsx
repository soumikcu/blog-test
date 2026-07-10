import React from 'react';
import Link from 'next/link';

export default function CreativeAboutPortfolio() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 font-mono antialiased selection:bg-pink-500 selection:text-black">
      
      {/* HEADER */}
      <header className="border-b border-slate-800/80 bg-[#0B0F19]/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2 font-bold tracking-widest text-sm text-cyan-400">
            <span className="text-pink-500 font-black text-base group-hover:rotate-180 transition-transform duration-300">&lt;/&gt;</span> 
            SOUMIK.LOG
          </Link>
          <nav className="flex space-x-1 bg-slate-950 p-1 rounded-full border border-slate-800 text-xs font-semibold">
            <Link href="/" className="text-slate-400 hover:text-slate-200 px-4 py-1.5 rounded-full transition-colors">Blogs</Link>
            <Link href="/about" className="bg-slate-800 text-pink-400 px-4 py-1.5 rounded-full shadow-sm">About &amp; Work</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        
        {/* INTERACTIVE PROFILE IDENTIFIER */}
        <div className="grid md:grid-cols-3 gap-8 items-start mb-20">
          <div className="md:col-span-2 space-y-4">
            <div className="text-xs uppercase font-bold tracking-widest text-pink-500">// TECHNICAL ADVISOR III</div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Soumik Chakraborty Utsho</h1>
            <p className="font-sans text-slate-400 leading-relaxed text-sm sm:text-base">
              Currently operating at Sherweb as an M365 Enterprise Technical Advisor III. Graduated in Computer Support and Networking from Pearson Electrotechnology Center. Specialized core interests mapped directly to Azure Cloud structures, CISCO systems routing, and Hybrid Active Directory security infrastructure.
            </p>
            <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl text-xs text-slate-400 leading-relaxed italic border-l-2 border-l-pink-500">
              "I am always willing to learn new things and provide exceptional customer services to make people happy."
            </div>
          </div>
          
          {/* CREATIVE CARD BLOCK AS USER HEADSHOT PLACEHOLDER */}
          <div className="bg-gradient-to-br from-pink-600/20 to-cyan-600/20 border border-slate-800 p-6 rounded-2xl text-center backdrop-blur-sm shadow-xl relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl" />
            <div className="text-4xl mb-4">🛡️</div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">Identity Security</div>
            <div className="text-3xs text-slate-500 font-mono mt-1">SYS: ADMIN ACTIVE</div>
          </div>
        </div>

        {/* RE-ENGINEERED PORTFOLIO WORK PIECES */}
        <div className="space-y-12">
          <h2 className="text-xl font-bold text-white tracking-wider flex items-center gap-3">
            <span className="w-1.5 h-6 bg-cyan-400 block rounded-full"></span> 
            Wix Project Remaster &amp; Details
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            
            {/* REMASTERED PROJECT CARD 1 */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-cyan-500/40 transition-colors">
              <div className="p-6">
                {/* Simulated Project Interface Image Representation */}
                <div className="w-full h-36 bg-gradient-to-r from-slate-900 to-slate-850 border border-slate-800 rounded-xl mb-4 flex items-center justify-center text-slate-600 text-xs tracking-widest relative overflow-hidden">
                  <span className="font-mono text-cyan-500/20 absolute -right-4 -bottom-4 text-6xl font-bold select-none">PY</span>
                  [ GRAPH_VISUAL_01 ]
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Python Automation Toolkit</h3>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  Engineered modular backend scripts mapping directly into enterprise administration logging directories. Parsed systemic runtime behaviors, automated structural backup triggers, and minimized core operations bottleneck points.
                </p>
              </div>
              <div className="px-6 pb-6 pt-2 flex gap-2">
                <span className="text-3xs bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">PYTHON</span>
                <span className="text-3xs bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">SYSADMIN</span>
              </div>
            </div>

            {/* REMASTERED PROJECT CARD 2 */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-pink-500/40 transition-colors">
              <div className="p-6">
                {/* Simulated Project Interface Image Representation */}
                <div className="w-full h-36 bg-gradient-to-r from-slate-900 to-slate-850 border border-slate-800 rounded-xl mb-4 flex items-center justify-center text-slate-600 text-xs tracking-widest relative overflow-hidden">
                  <span className="font-mono text-pink-500/20 absolute -right-4 -bottom-4 text-6xl font-bold select-none">SQL</span>
                  [ ARCH_MODEL_02 ]
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Relational Database Schemas</h3>
                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  Constructed structured table layouts designed for query optimization and zero configuration anomalies. Geared towards high availability scaling nodes within hybrid active directories and isolated network matrices.
                </p>
              </div>
              <div className="px-6 pb-6 pt-2 flex gap-2">
                <span className="text-3xs bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">SQL</span>
                <span className="text-3xs bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">DB CONFIG</span>
              </div>
            </div>

          </div>
        </div>

        {/* SOCIAL CHANNELS EXTERNAL MATRIX */}
        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span className="text-slate-600">Source Portfolio Mirror: scutsho.wixsite.com</span>
          <div className="flex space-x-6">
            <a href="http://linkedin.com/in/soumik514" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">LinkedIn</a>
            <a href="http://facebook.com/scutsho" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-300 transition-colors">Facebook</a>
          </div>
        </div>

      </main>
    </div>
  );
}