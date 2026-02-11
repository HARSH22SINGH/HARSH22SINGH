import React from 'react';
import Navbar from '../components/Navbar';

const Insights: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-lexend">
      <div className="max-w-[480px] mx-auto min-h-screen flex flex-col pb-32">
        <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 ios-blur border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center px-4 py-3 justify-between">
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
            </button>
            <h1 className="text-slate-900 dark:text-white text-lg font-semibold tracking-tight">Advanced Insights</h1>
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" id="share-report">
              <span className="material-symbols-outlined text-xl">ios_share</span>
            </button>
          </div>
        </header>

        <div className="px-4 py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Report Period</span>
              <span className="text-sm font-medium">Oct 23 - Oct 29, 2023</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-full border border-slate-200 dark:border-slate-700">
              <button className="px-4 py-1.5 text-xs font-bold bg-white dark:bg-slate-600 shadow-sm rounded-full text-primary">Weekly</button>
              <button className="px-4 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">Monthly</button>
            </div>
          </div>

          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="size-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-lg">compare_arrows</span>
              </div>
              <span className="text-sm font-semibold">Compare with last week</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input checked readOnly className="sr-only peer" type="checkbox" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 px-4 pb-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wide">Completion</p>
              <span className="text-green-500 text-[10px] font-bold bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">+5%</span>
            </div>
            <p className="text-primary text-2xl font-bold">92%</p>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-primary h-full rounded-full w-[92%]"></div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wide">Pain Avg</p>
              <span className="text-primary text-[10px] font-bold bg-primary/10 px-1.5 py-0.5 rounded">Stable</span>
            </div>
            <p className="text-slate-900 dark:text-white text-2xl font-bold">2.4</p>
            <p className="text-[10px] text-slate-400 mt-3">Target: &lt; 2.0</p>
          </div>
        </div>

        <div className="px-4 py-2">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800 relative">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-slate-900 dark:text-slate-100 text-base font-bold">Weekly Activity</h3>
              <span className="text-xs font-medium text-slate-400">Target: 45m/day</span>
            </div>
            <div className="flex items-end justify-between h-48 gap-2 relative">
              <div className="absolute -top-10 left-[45%] bg-slate-900 text-white text-[10px] py-1 px-2 rounded shadow-lg z-10 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-slate-900">
                48 mins
              </div>
              {[
                { d: 'M', h: 'h-[60%]' },
                { d: 'T', h: 'h-[95%]' },
                { d: 'W', h: 'h-[85%]', active: true },
                { d: 'T', h: 'h-[90%]' },
                { d: 'F', h: 'h-[70%]' },
                { d: 'S', h: 'h-[30%]' },
                { d: 'S', h: 'h-[50%]' },
              ].map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-3">
                  <div className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-xl relative h-32">
                    <div className={`absolute bottom-0 w-full bg-primary rounded-xl ${day.h} shadow-[0_-4px_10px_rgba(43,140,238,0.2)] ${day.active ? 'border-4 border-primary/20' : ''}`}></div>
                  </div>
                  <span className={`text-[10px] font-bold ${day.active ? 'text-primary' : 'text-slate-400'}`}>{day.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="bg-primary/5 dark:bg-primary/10 p-5 rounded-2xl border border-primary/20 shadow-premium">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-10 rounded-full border-2 border-primary overflow-hidden">
                <img alt="Physio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDk2uNxoHFhCmrE6x_CZVrZV_v9zkDPHpEGqqlob8iqpnIjFVwsypVKrV5xIZW_2hfI1Htey9z-NO5SGcsIAc1PB2_MtW4jDSSprhfYttvLeEyowfxTQ54jw-RiLx8VYxS8HgZxcrvwKro24pjX-YNG9ZfvX_eNpskN7UKZGAVM7eofc72K3Tf5r6UaDZXfryg4HjChyK9LhIYsJ-0kSFw0EH_UH0wXA6AJ8azkq3wHkS1FnSSmz0DkaMlDarOom_YkhrAPknu6nao" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Physio's Notes</h4>
                <p className="text-[10px] text-primary font-semibold uppercase tracking-wider">By Dr. Sarah Mitchell</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
              "Great improvement in knee stability this week. Ensure you keep the extension holds for the full 10 seconds. We might increase resistance next session if pain stays below 3/10."
            </p>
          </div>
        </div>

        <div className="px-4 py-2">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-slate-900 dark:text-slate-100 text-base font-bold">Range of Motion</h3>
              <span className="text-xs font-bold text-primary">+15° this month</span>
            </div>
            <div className="flex items-center gap-8">
              <div className="relative size-32 flex-shrink-0">
                <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="progGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                      <stop offset="0%" stopColor="#2b8cee"></stop>
                      <stop offset="100%" stopColor="#60a5fa"></stop>
                    </linearGradient>
                  </defs>
                  <circle className="text-slate-100 dark:text-slate-800" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="8"></circle>
                  <circle cx="50" cy="50" fill="transparent" r="42" stroke="url(#progGradient)" strokeDasharray="263.8" strokeDashoffset="65.95" strokeLinecap="round" strokeWidth="10"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold">145°</span>
                  <span className="text-[9px] uppercase font-bold text-slate-400">Current</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 flex-1">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-primary">75%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
                    <div className="bg-primary h-full rounded-full w-[75%]"></div>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-snug">Approaching full flexion target of 180°.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 pt-6 pb-2 flex justify-between items-end">
          <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight">Performed Exercises</h3>
          <button className="text-primary text-xs font-bold">View History</button>
        </div>

        <div className="flex flex-col gap-3 px-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800 flex items-center gap-4">
            <div className="bg-primary/10 size-12 rounded-xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">fitness_center</span>
            </div>
            <div className="flex-1">
              <p className="text-slate-900 dark:text-white font-bold text-sm">Knee Extensions</p>
              <p className="text-slate-400 text-xs">3 sets • 12 reps • 5kg</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wide">Easy</span>
              <span className="text-[10px] text-slate-400">Completed</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-800 flex items-center gap-4">
            <div className="bg-primary/10 size-12 rounded-xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">directions_walk</span>
            </div>
            <div className="flex-1">
              <p className="text-slate-900 dark:text-white font-bold text-sm">Step Ups</p>
              <p className="text-slate-400 text-xs">2 sets • 10 reps</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wide">Medium</span>
              <span className="text-[10px] text-slate-400">Completed</span>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto p-4 bg-white/90 dark:bg-background-dark/90 ios-blur border-t border-slate-200 dark:border-slate-800 flex gap-3">
          <button className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold text-sm shadow-premium flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-lg">picture_as_pdf</span>
            Share Report
          </button>
          <button className="size-14 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl flex items-center justify-center active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-xl">link</span>
          </button>
        </div>
      </div>
      <Navbar />
    </div>
  );
};

export default Insights;
