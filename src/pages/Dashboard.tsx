import React from 'react';
import Navbar from '../components/Navbar';

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-md mx-auto min-h-screen pb-28 relative overflow-hidden flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <header className="pt-14 pb-4 px-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden">
                <img
                  alt="Avatar"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAssVImxtpnmxGe5XVlwM8HArCHJml808ENgEq1uIzWj0hqnQry51o6RyN6akovXGOfSXmAN9KUM7IGUmxp_CDTDm8nMa9-WGgQ9rEtjdteUJMttwhSGjoge-hu3C1VbBY7n-IOkjLdiVeRJw8mgO-hs4FHloBjpNr0X0fzeLOiL56QJnma6ptfAoNI-Y-UpdfQacL8kVxCYFXjVY6R4tXNDsGxrYo-AWBngt4Fv0pnuYeS-qW8ANyJlmorjvJsHTAhvhzdImQ0JTw"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
            </div>
            <div>
              <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em]">Tuesday, Oct 24</h2>
              <h1 className="text-2xl font-bold tracking-tight">Hi, Alex 👋</h1>
            </div>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-2xl flex items-center space-x-2 border border-slate-200 dark:border-slate-700">
            <span className="material-symbols-outlined text-amber-500 text-xl">wb_sunny</span>
            <span className="text-sm font-semibold">72°F</span>
            <div className="h-4 w-[1px] bg-slate-300 dark:bg-slate-600"></div>
            <span className="material-symbols-outlined text-primary text-xl">mood</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest">Progress Today</p>
                </div>
                <h3 className="text-4xl font-black">65<span className="text-xl font-medium opacity-80">%</span></h3>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center space-x-1">
                <span className="material-symbols-outlined text-sm text-yellow-300 fill-1">local_fire_department</span>
                <span className="text-xs font-bold">5 Day Streak</span>
              </div>
            </div>
            <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden mb-2">
              <div className="bg-white h-full transition-all duration-1000 ease-out rounded-full shadow-[0_0_12px_rgba(255,255,255,0.5)]" style={{ width: '65%' }}></div>
            </div>
            <p className="text-blue-50 text-[11px] font-medium flex items-center">
              <span className="material-symbols-outlined text-xs mr-1">task_alt</span>
              You've completed 2 of 3 scheduled routines
            </p>
          </div>
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-blue-400/20 rounded-full blur-xl"></div>
        </div>
      </header>

      <main className="flex-1 px-6 pt-6">
        <div className="mb-8">
          <button className="w-full bg-sos animate-pulse-soft hover:bg-red-600 active:scale-[0.98] transition-all py-5 rounded-2xl shadow-lg flex items-center justify-between px-6">
            <div className="flex items-center space-x-4">
              <div className="bg-white/25 p-2.5 rounded-xl">
                <span className="material-symbols-outlined text-white text-3xl font-bold">emergency</span>
              </div>
              <div className="text-left">
                <span className="text-white text-xl font-black block leading-none">SOS HELP</span>
                <span className="text-red-100 text-[10px] font-bold uppercase tracking-wider">Tap for immediate aid</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-white/50 text-2xl">chevron_right</span>
          </button>
        </div>

        <div className="mb-8 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/50 p-4 rounded-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-amber-100 dark:bg-amber-800 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400">pill</span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900 dark:text-amber-100">Morning Meds</h4>
              <p className="text-xs text-amber-700 dark:text-amber-400">Take with water • 9:00 AM</p>
            </div>
          </div>
          <button className="bg-amber-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">Mark Taken</button>
        </div>

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-black tracking-tight">Today's Routine</h2>
          <button className="text-primary font-bold text-xs uppercase tracking-wider flex items-center">
            History <span className="material-symbols-outlined text-sm ml-0.5">history</span>
          </button>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl flex items-center border border-slate-100 dark:border-slate-700 ios-shadow group">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-200">
              <img alt="Wrist Flexion" className="w-full h-full object-cover grayscale opacity-40" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJESMTSU94mq1n4sR7tcCzzXMj6IWNW-EPhdG3-fnNpETBUe1DIEVHgqgm4IQJsWbAlKr6D5cySSzGCZ9tbZrlCsH7OacWPjBFqYJ6k8mUYxuDzPE20QEyirqOoUAbT6A_W5IG14SNOuZ6SXIUZYT6SclCakYEQgwDG0mhDZIWSxBH2RyB5r0ElIzX3xZBcyLOLpvY0imlV0F6I3ygiV8bqctwcYO8MTqyIAm5iqjSnf0B0UJJ0ZWcR6YFbFuB_IhitulRPWui5KI" />
              <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-green-600 text-4xl font-bold">check_circle</span>
              </div>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[10px] font-black uppercase rounded">Done</span>
              </div>
              <h4 className="font-bold text-slate-400 line-through text-lg">Wrist Flexion</h4>
              <div className="flex items-center space-x-3 mt-1 text-slate-400 text-xs font-medium">
                <span className="flex items-center"><span className="material-symbols-outlined text-sm mr-1">timer</span>08:12</span>
                <span className="flex items-center"><span className="material-symbols-outlined text-sm mr-1">signal_cellular_alt</span>Easy</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl flex items-center border-2 border-primary ios-shadow">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden shadow-inner">
              <img alt="Leg Extensions" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxT52ud-C7Flg69hKBWLgjt2vw9JmDQ1w4LfkoDkgO9-I3YEtUJtZYTHulnML2ME9CYACM4UXO6rdOkWLFtrJE4Qh72oiBjdbM2U4z6gC2MVfgbi9S3iwDhqTK-9mTyAllSLD0KASgHj1DjW0ttEqCj4U2Om-lnfOsfyFErHIRqblqbYwQvqIvTkiY96Q_UbaUuC-Fx3kI9Gq_2lCAb1vDhu-Y4-7GmtzRGAHr19Xt87vdf_mNh2quk1wkru6XfwYA7RtCqlwt54Y" />
              <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[9px] font-bold text-center py-1 rounded-lg">
                EST. 15 MIN
              </div>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-primary text-[10px] font-black uppercase rounded">Current</span>
                <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-[10px] font-black uppercase rounded flex items-center">
                  Medium
                </span>
              </div>
              <h4 className="font-black text-lg leading-tight">Leg Extensions</h4>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 flex items-center">
                <span className="material-symbols-outlined text-xs mr-1 text-primary">replay</span>
                3 sets • 12 reps
              </p>
              <div className="mt-2 flex items-center space-x-2">
                <div className="h-1.5 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full">
                  <div className="h-full bg-primary w-1/3 rounded-full"></div>
                </div>
                <span className="text-[10px] font-bold text-primary">05:00 left</span>
              </div>
            </div>
            <button className="bg-primary text-white h-11 w-11 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 ml-2">
              <span className="material-symbols-outlined font-bold">play_arrow</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl flex items-center border border-slate-100 dark:border-slate-700 ios-shadow opacity-75">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-200">
              <img alt="Shoulder Press" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYcuojwiqdrwW0keC7IbJBQTe3tnRz1vEk3d38L6eIf7-XSBWp-1UbnWLLkhzlSA_TgSiha08RinMRhxPdHytZMp84jkrHPzuQbrlEnoLB9HoCyciZ9OvyUajuoY3f7lqkCb2Tfx9VQN_-0MjN8DBBnxXw5yXPW2TfZV-QaeUHXVYlz6KbHP_Hfn8nMLVsbL0Kc6bKcvVvXGAiW5TsB6DI1nEgUKX59Z5jSvCX2iadDZqOSCbOJZKEdXz0tK5lBfO0FtDwjVY4OGQ" />
              <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[1px]">
                <span className="material-symbols-outlined text-white text-2xl">lock</span>
              </div>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 text-[10px] font-black uppercase rounded">Locked</span>
                <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-black uppercase rounded">Hard</span>
              </div>
              <h4 className="font-bold text-lg">Shoulder Press</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">12 mins • 3 sets</p>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-28 right-6">
        <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-4 rounded-2xl shadow-2xl active:scale-90 transition-all flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">support_agent</span>
        </button>
      </div>

      <Navbar />

      <div className="fixed top-14 right-4 z-[100]">
        <button
          className="p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg active:scale-95 transition-all"
          onClick={() => document.documentElement.classList.toggle('dark')}
        >
          <span className="material-symbols-outlined dark:hidden text-slate-700">dark_mode</span>
          <span className="material-symbols-outlined hidden dark:block text-amber-400">light_mode</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
