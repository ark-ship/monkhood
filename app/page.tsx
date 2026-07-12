import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center mt-12 md:mt-20">
      
      {/* Hero Section */}
      <div className="w-full text-left md:text-center mb-24 relative">
        <div className="inline-block border border-[#d4f90b] bg-[#d4f90b]/10 text-[#d4f90b] px-4 py-1.5 mb-8 text-xl">
          [!] ROBINHOOD
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-bold text-white mb-6 tracking-wide uppercase leading-none">
          <span className="text-[#d4f90b]">2,222</span> MONKS. <br />
        </h1>
        
        <p className="text-2xl text-gray-400 mt-8 max-w-2xl mx-auto leading-relaxed border-l-2 border-[#d4f90b] pl-4 md:border-none md:pl-0">
        MONKHOOD dropping exclusively on Robinhood Chain.
        </p>

        <div className="mt-10 flex flex-col md:flex-row gap-6 justify-center">
          <Link href="/whitelist" className="bg-[#d4f90b] text-black text-2xl px-8 py-4 uppercase font-bold hover:bg-white transition-colors text-center">
            Get Whitelisted
          </Link>
          <a href="https://robinhood.com" target="_blank" rel="noreferrer" className="btn-pixel text-2xl px-8 py-4 uppercase font-bold text-center">
            RH-Chain Info
          </a>
        </div>
      </div>

     
      <div className="grid md:grid-cols-2 gap-8 w-full">
        
        
        <div className="pixel-card p-10 group flex flex-col justify-between">
          <div>
            <div className="text-[#d4f90b] text-xl mb-4">// NO BULLSHIT.</div>
            <h2 className="text-4xl text-white mb-6 uppercase">Why we built this.</h2>
            <p className="text-2xl text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
              We chose to build MonkHood as the premier culture club on the Robinhood Chain. You mint, you hold, you get access to our snapshot tools. That's it. Pure utility, absolute zen.
            </p>
          </div>
          <div className="mt-8 text-gray-500 font-mono text-lg p-4 border border-[#222] bg-black/50">
            SUPPLY CAP: 2,222 <br/>
            ECOSYSTEM: ROBINHOOD
          </div>
        </div>

        
        <div className="pixel-card p-10">
          <div className="border-b border-[#222] pb-4 mb-8 flex justify-between items-end">
            <h2 className="text-4xl text-white uppercase">The Rollout</h2>
            <span className="text-[#d4f90b] text-xl animate-pulse">_</span>
          </div>
          
          <div className="space-y-6 text-2xl font-mono">
            <div className="flex gap-4 items-start">
              <span className="text-gray-600">01</span>
              <div>
                <div className="text-[#d4f90b]">Filter</div>
                <div className="text-lg text-gray-500 mt-1">Grinding is dead. We handpick real humans, no bots allowed.</div>
              </div>
            </div>
            
            <div className="flex gap-4 items-start opacity-70 hover:opacity-100 transition-opacity">
              <span className="text-gray-600">02</span>
              <div>
                <div className="text-white">Drop</div>
                <div className="text-lg text-gray-500 mt-1">2,222 Monks go live on the Robinhood Chain.</div>
              </div>
            </div>
            
            <div className="flex gap-4 items-start opacity-40 hover:opacity-100 transition-opacity">
              <span className="text-gray-600">03</span>
              <div>
                <div className="text-white">Toolkit</div>
                <div className="text-lg text-gray-500 mt-1">Our RH-Chain Snapshot tool unlocks for all holders.</div>
              </div>
            </div>
            
            <div className="flex gap-4 items-start opacity-20 hover:opacity-100 transition-opacity">
              <span className="text-gray-600">04</span>
              <div>
                <div className="text-white">Zen Mode</div>
                <div className="text-lg text-gray-500 mt-1">We build, we chill. The community drives the future.</div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}