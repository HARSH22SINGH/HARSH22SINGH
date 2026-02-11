import React from 'react';
import { useNavigate } from 'react-router-dom';

const ExercisePlayer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex justify-center">
      <div className="w-full max-w-[430px] bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative shadow-2xl overflow-hidden">
        <div className="h-12 w-full flex justify-between items-center px-6">
          <span className="text-sm font-semibold">9:41</span>
          <div className="flex gap-1.5 items-center">
            <span className="material-symbols-rounded text-[18px]">signal_cellular_4_bar</span>
            <span className="material-symbols-rounded text-[18px]">wifi</span>
            <span className="material-symbols-rounded text-[18px]">battery_full</span>
          </div>
        </div>

        <header className="flex items-center justify-between px-4 py-2">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <span className="material-symbols-rounded text-slate-600 dark:text-slate-400">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold">Wrist Extension</h1>
          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <span className="material-symbols-rounded text-slate-600 dark:text-slate-400">more_horiz</span>
          </button>
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
          <div className="px-4 mt-4">
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-lg group">
              <img
                alt="Physiotherapy demonstration video"
                className="w-full h-full object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ27dcEeiCfVSZt-3ohh_0eHq_BUPGfObiMbEYRgZMeix7-8YfIbjDqZwDnLhdAnfel2ujeTgKnVBzvFPTjjl67KHi0SJfhlhUEb5lZxNlazi3JsGZHCbqPB-qb4XH-Mb6z_qg_10YsqlB9HV27OzMYzQE5Z7PtVXo_whe_YVC8vdn90e3-DvXAeGfbkFTqunfWlouvcUfUTPFVPv8SJNkxV1R9476Yzc61eJG0XJxaW1uwYA5Py8gouByAsACtaVKzIgGHwYcoYQ"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white transition-transform active:scale-90">
                  <span className="material-symbols-rounded text-4xl">play_arrow</span>
                </button>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md">
                04:20
              </div>
            </div>
          </div>

          <div className="px-4 mt-8 flex flex-col items-center">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-slate-200 dark:text-slate-800" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-primary rounded-full" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset="184.3" strokeWidth="8"></circle>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-bold tracking-tight">00:45</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">Remaining</span>
              </div>
            </div>
          </div>

          <div className="px-4 mt-8">
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-[24px] shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="material-symbols-rounded text-primary">description</span>
                Exercise Instructions
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Rest your forearm on a table with your hand hanging over the edge, palm down. Slowly lift your hand upward as far as comfortable. Hold for 3 seconds.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl">
                  <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Sets</p>
                  <p className="text-xl font-bold">3 Sets</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl">
                  <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Reps</p>
                  <p className="text-xl font-bold">12 Reps</p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 mt-6">
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-[24px] shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-semibold mb-2">Session Update</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">How did this session feel for you?</p>
              <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-2">
                <button className="flex-shrink-0 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-primary hover:text-white transition-all">Easy</button>
                <button className="flex-shrink-0 px-4 py-2 rounded-full border border-primary bg-primary/10 text-primary text-sm font-medium">Moderate</button>
                <button className="flex-shrink-0 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-primary hover:text-white transition-all">Difficult</button>
              </div>
              <label className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">Message for Therapist</label>
              <textarea
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary transition-all resize-none placeholder-slate-400"
                placeholder="Share any pain or difficulty encountered..."
                rows={3}
              ></textarea>
            </div>
          </div>

          <div className="px-4 mt-6">
            <button className="w-full flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl text-red-600 dark:text-red-400">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-full">
                  <span className="material-symbols-rounded">emergency</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Emergency SOS</p>
                  <p className="text-[10px] opacity-80 uppercase font-semibold">Alert Caregiver Immediately</p>
                </div>
              </div>
              <span className="material-symbols-rounded">arrow_forward_ios</span>
            </button>
          </div>
        </main>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light dark:via-background-dark to-transparent pt-10">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-[20px] shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-rounded">check_circle</span>
            Mark as Complete
          </button>
          <div className="h-1.5 w-32 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-6"></div>
        </div>
      </div>
    </div>
  );
};

export default ExercisePlayer;
