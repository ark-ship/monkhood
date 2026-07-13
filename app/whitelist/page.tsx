"use client";
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy';
const supabase = createClient(supabaseUrl, supabaseKey);

type TaskState = 'idle' | 'loading' | 'done';

export default function Whitelist() {
  const [step, setStep] = useState<'tasks' | 'form'>('tasks');
  const [taskStatus, setTaskStatus] = useState<{ follow: TaskState, likeRt: TaskState, tag: TaskState }>({
    follow: 'idle',
    likeRt: 'idle',
    tag: 'idle'
  });

  const allTasksDone = taskStatus.follow === 'done' && taskStatus.likeRt === 'done' && taskStatus.tag === 'done';

  const [formData, setFormData] = useState({ wallet: '', twitter: '', tweetUrl: '', humanProof: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'duplicate' | 'blocked'>('idle');

  useEffect(() => {
    if (localStorage.getItem('monkhood_wl_status') === 'registered') {
      setStatus('blocked');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTaskClick = (taskName: 'follow' | 'likeRt' | 'tag', url: string) => {
    if (taskStatus[taskName] === 'done') return;
    window.open(url, '_blank');
    setTaskStatus(prev => ({ ...prev, [taskName]: 'loading' }));
    setTimeout(() => {
      setTaskStatus(prev => ({ ...prev, [taskName]: 'done' }));
    }, 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.humanProof !== '2222') {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('submitting');

    const { error } = await supabase
      .from('whitelist_entries')
      .insert([{ 
        wallet: formData.wallet, 
        twitter: formData.twitter, 
        tweet_url: formData.tweetUrl 
      }]);

    if (error) {
      if (error.code === '23505') {
        setStatus('duplicate');
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } else {
      localStorage.setItem('monkhood_wl_status', 'registered');
      setStatus('success');
    }
  };

  if (status === 'blocked') {
    return (
      <div className="flex flex-col items-center mt-12 md:mt-20 mb-20">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 uppercase tracking-widest">
            [ MONKHOOD WHITELIST ]
          </h1>
        </div>
        <div className="w-full max-w-xl pixel-card p-12 text-center border-red-500">
          <div className="text-6xl mb-6 text-red-500 font-bold">X</div>
          <h2 className="text-3xl text-white mb-4 uppercase tracking-wide">ACCESS DENIED</h2>
          <p className="text-xl text-gray-400 font-mono">
            DEVICE ALREADY REGISTERED. ONE ENTRY PER USER.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center mt-12 md:mt-16 mb-20">
      
      <div className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 uppercase tracking-widest">
          [ MONKHOOD WHITELIST ]
        </h1>
        <p className="text-xl text-gray-400 max-w-xl mx-auto leading-relaxed">
          {step === 'tasks' ? "Complete Tasks to Submit your Application." : "Submit your credentials below."}
        </p>
      </div>

      <div className="w-full max-w-xl pixel-card p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-[#222] text-xs px-3 py-1 text-gray-400 border-b border-l border-[#333]">
          SYS.MODULE.{step === 'tasks' ? 'CLEARANCE' : 'REGISTRATION'}
        </div>

        {step === 'tasks' && (
          <div className="animate-in fade-in duration-300">
            <h2 className="text-3xl text-white mb-6 uppercase border-b border-[#333] pb-4">[ REQUIRED TASKS ]</h2>
            <div className="space-y-4 mb-8 font-mono text-lg">
              
              <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 border transition-colors ${taskStatus.follow === 'done' ? 'border-[#d4f90b] bg-[#d4f90b]/5' : 'border-[#333] bg-black/50'}`}>
                <div className="text-white">1. Follow <span className="font-bold">@MonkHood_</span></div>
                <button 
                  onClick={() => handleTaskClick('follow', 'https://x.com/MonkHood_')}
                  disabled={taskStatus.follow === 'done' || taskStatus.follow === 'loading'}
                  className={`w-full md:w-40 py-2 uppercase font-bold text-sm tracking-widest border transition-all ${
                    taskStatus.follow === 'done' ? 'border-[#d4f90b] text-[#d4f90b] bg-transparent cursor-default' : 
                    taskStatus.follow === 'loading' ? 'border-[#444] text-gray-400 bg-[#222] cursor-wait' : 
                    'border-[#d4f90b] bg-[#d4f90b] text-black hover:bg-white'
                  }`}
                >
                  {taskStatus.follow === 'done' ? '✓ VERIFIED' : taskStatus.follow === 'loading' ? 'VERIFYING...' : 'EXECUTE'}
                </button>
              </div>

              <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 border transition-colors ${taskStatus.likeRt === 'done' ? 'border-[#d4f90b] bg-[#d4f90b]/5' : 'border-[#333] bg-black/50'}`}>
                <div className="text-white">2. Like & RT Pinned Tweet</div>
                <button 
                  onClick={() => handleTaskClick('likeRt', 'https://x.com/MonkHood_/status/2076558715155595736?s=20')}
                  disabled={taskStatus.likeRt === 'done' || taskStatus.likeRt === 'loading'}
                  className={`w-full md:w-40 py-2 uppercase font-bold text-sm tracking-widest border transition-all ${
                    taskStatus.likeRt === 'done' ? 'border-[#d4f90b] text-[#d4f90b] bg-transparent cursor-default' : 
                    taskStatus.likeRt === 'loading' ? 'border-[#444] text-gray-400 bg-[#222] cursor-wait' : 
                    'border-[#d4f90b] bg-[#d4f90b] text-black hover:bg-white'
                  }`}
                >
                  {taskStatus.likeRt === 'done' ? '✓ VERIFIED' : taskStatus.likeRt === 'loading' ? 'VERIFYING...' : 'EXECUTE'}
                </button>
              </div>

              <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 border transition-colors ${taskStatus.tag === 'done' ? 'border-[#d4f90b] bg-[#d4f90b]/5' : 'border-[#333] bg-black/50'}`}>
                <div className="text-white">3. Reply & Tag 3 Frens</div>
                <button 
                  onClick={() => handleTaskClick('tag', 'https://x.com/MonkHood_/status/2076558715155595736?s=20')}
                  disabled={taskStatus.tag === 'done' || taskStatus.tag === 'loading'}
                  className={`w-full md:w-40 py-2 uppercase font-bold text-sm tracking-widest border transition-all ${
                    taskStatus.tag === 'done' ? 'border-[#d4f90b] text-[#d4f90b] bg-transparent cursor-default' : 
                    taskStatus.tag === 'loading' ? 'border-[#444] text-gray-400 bg-[#222] cursor-wait' : 
                    'border-[#d4f90b] bg-[#d4f90b] text-black hover:bg-white'
                  }`}
                >
                  {taskStatus.tag === 'done' ? '✓ VERIFIED' : taskStatus.tag === 'loading' ? 'VERIFYING...' : 'EXECUTE'}
                </button>
              </div>

            </div>
            <button onClick={() => setStep('form')} disabled={!allTasksDone} className={`w-full text-2xl py-4 uppercase font-bold pixel-shadow-sm transition-all ${allTasksDone ? 'bg-[#d4f90b] text-black hover:bg-white cursor-pointer' : 'bg-[#333] text-gray-500 cursor-not-allowed border border-[#444]'}`}>
              {allTasksDone ? 'ACCESS WHITELIST FORM' : 'AWAITING CLEARANCE...'}
            </button>
          </div>
        )}

        {step === 'form' && status !== 'success' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#d4f90b]/10 border border-[#d4f90b] text-[#d4f90b] px-4 py-3 mb-8 font-mono text-sm flex gap-3 items-start">
              <span className="text-xl leading-none">!</span>
              <p>Paste the direct link to your reply where you tagged 3 friends. We check every single link manually.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-400 text-xl mb-2 uppercase font-bold flex gap-2 items-center">
                  <span className="text-[#d4f90b]">{'>'}</span> Wallet Address
                </label>
                <input type="text" name="wallet" required pattern="^0x[a-fA-F0-9]{40}$" placeholder="0x..." value={formData.wallet} onChange={handleChange} className="w-full bg-black/50 border border-[#333] text-white p-4 text-xl focus:outline-none focus:border-[#d4f90b] transition-colors placeholder-gray-700 font-mono" />
              </div>

              <div>
                <label className="block text-gray-400 text-xl mb-2 uppercase font-bold flex gap-2 items-center">
                  <span className="text-[#d4f90b]">{'>'}</span> Twitter Handle
                </label>
                <input type="text" name="twitter" required placeholder="@username" value={formData.twitter} onChange={handleChange} className="w-full bg-black/50 border border-[#333] text-white p-4 text-xl focus:outline-none focus:border-[#d4f90b] transition-colors placeholder-gray-700 font-mono" />
              </div>

              <div>
                <label className="block text-gray-400 text-xl mb-2 uppercase font-bold flex gap-2 items-center justify-between">
                  <span className="flex gap-2 items-center">
                    <span className="text-[#d4f90b]">{'>'}</span> Reply URL (Proof of Tags)
                  </span>
                </label>
                <input type="url" name="tweetUrl" required placeholder="https://x.com/username/status/..." value={formData.tweetUrl} onChange={handleChange} className="w-full bg-black/50 border border-[#333] text-white p-4 text-xl focus:outline-none focus:border-[#d4f90b] transition-colors placeholder-gray-700 font-mono" />
              </div>

              <div className="pt-6 border-t border-[#333] mt-6">
                <label className="block text-red-500 text-xl mb-2 uppercase font-bold flex justify-between items-end">
                  <span className="flex gap-2 items-center"><span className="text-red-500">{'>'}</span> SECURITY CHECK</span>
                </label>
                <p className="text-gray-400 text-sm mb-3 font-mono">What is the exact total supply of MonkHood?</p>
                <input type="text" name="humanProof" required placeholder="Enter number..." value={formData.humanProof} onChange={handleChange} className={`w-full bg-black/50 border p-4 text-xl focus:outline-none font-mono ${status === 'error' || status === 'duplicate' ? 'border-red-500 text-red-500' : 'border-[#333] text-white focus:border-[#d4f90b]'}`} />
                {status === 'duplicate' && (
                  <p className="text-red-500 mt-2 font-mono text-sm animate-pulse">[ERROR] WALLET OR TWITTER ALREADY REGISTERED</p>
                )}
                {status === 'error' && (
                  <p className="text-red-500 mt-2 font-mono text-sm animate-pulse">[ERROR] INVALID SECURITY CHECK</p>
                )}
              </div>

              <button type="submit" disabled={status === 'submitting'} className="w-full mt-6 bg-[#d4f90b] text-black text-2xl py-4 uppercase font-bold pixel-shadow-sm transition-all hover:bg-white flex justify-center items-center gap-3">
                {status === 'submitting' ? <><span className="animate-spin">[*]</span> SUBMITTING...</> : 'SUBMIT WHITELIST'}
              </button>
            </form>
          </div>
        )}

        {step === 'form' && status === 'success' && (
          <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
            <div className="text-6xl mb-6 text-[#d4f90b] font-bold">✓</div>
            <h2 className="text-3xl text-white mb-2 uppercase tracking-wide">APPLICATION LOGGED.</h2>
            <div className="text-[#d4f90b] text-lg mb-8 font-mono">STATUS: PENDING REVIEW</div>
            
            <div className="bg-black/50 border border-[#333] p-4 text-left font-mono text-gray-400 mb-8 overflow-hidden">
              <p>{`> Wallet: ${formData.wallet.slice(0, 6)}...${formData.wallet.slice(-4)}`}</p>
              <p>{`> Twitter: ${formData.twitter}`}</p>
              <p className="truncate">{`> Reply URL: ${formData.tweetUrl}`}</p>
            </div>
            
            <button onClick={() => setStatus('blocked')} className="border border-[#d4f90b] text-[#d4f90b] px-8 py-3 uppercase hover:bg-[#d4f90b] hover:text-black transition-all">
              [ Acknowledge ]
            </button>
          </div>
        )}

      </div>
    </div>
  );
}