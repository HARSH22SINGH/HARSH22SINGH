import React, { useState } from 'react';

const PlanManagement: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-200 min-h-screen">
      <div className="h-12 w-full bg-background-light dark:bg-background-dark sticky top-0 z-50 flex items-center justify-between px-6 ios-blur bg-opacity-80 dark:bg-opacity-80">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex space-x-1.5 items-center">
          <span className="material-icons text-xs">signal_cellular_alt</span>
          <span className="material-icons text-xs">wifi</span>
          <span className="material-icons text-sm">battery_full</span>
        </div>
      </div>

      <header className="px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Plan Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Patient: John Doe</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <span className="material-icons">account_circle</span>
        </div>
      </header>

      <main className="px-6 pb-24 space-y-6">
        <section className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <span className="material-icons text-primary text-xl">insights</span>
              Weekly Progress
            </h2>
            <button className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">Detailed Report</button>
          </div>
          <div className="flex items-end justify-between h-32 gap-2 mb-4">
            {[
              { day: 'Mon', h: 'h-[60%]' },
              { day: 'Tue', h: 'h-[85%]' },
              { day: 'Wed', h: 'h-[40%]' },
              { day: 'Thu', h: 'h-[95%]' },
              { day: 'Fri', h: 'h-[55%]' },
            ].map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-primary/20 rounded-t-md relative h-28 overflow-hidden">
                  <div className={`absolute bottom-0 w-full bg-primary ${d.h} rounded-t-md`}></div>
                </div>
                <span className="text-[10px] font-medium text-slate-400">{d.day}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center">Completion rate: 72% this week (Up 5%)</p>
        </section>

        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-lg">Active Routine</h2>
            <button
              onClick={() => setShowModal(true)}
              className="text-primary text-sm font-medium flex items-center gap-1"
            >
              <span className="material-icons text-sm">add</span> Add Video
            </button>
          </div>
          <div className="space-y-3">
            <div className="bg-surface-light dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-slate-200 dark:bg-slate-700 flex-shrink-0 relative overflow-hidden">
                <img alt="Yoga routine thumbnail" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1Ri1jnKzfFwyDc_MnN0s5PaaL_AX-0JqWxgg_5y0S6TQ6_XqYU6Anr4uutScnrIcms7EJxemWO_pRaq_i18Gu55Bkj1xZhtWXlb4vE9xdhD9GIrycdpIT4ZdcsGrGZ3_jwTNn43Xx1_ruuVNgGzlCwpU6f54gd-E1nZwOSqIfhWgDIKSquSfw9ffRqn8FtcLdUyWMlRRh5GOOSyU27Yv75YdN90ZUq7a0_4TWFRmIdNyrHj3IKetuPI3p5B-xgX3qD0xXxXFMy98" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <span className="material-icons text-white">play_circle</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-sm">Shoulder Mobility</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">10 mins • 3 sets</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">DAILY</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold">RECOVERY</span>
                </div>
              </div>
              <button className="text-slate-400">
                <span className="material-icons">more_vert</span>
              </button>
            </div>

            <div className="bg-surface-light dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-slate-200 dark:bg-slate-700 flex-shrink-0 relative overflow-hidden">
                <img alt="Leg exercise thumbnail" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcXY5RVttPi--s-Sl_JsqZTEGvnlKMABf5jDP4chGw7OfHbOdKerEv_Cf9ajS7w9AZZEDGRKbxAH2bJ-_-FHAwPxvxRt9RUYoSQ_zQ-SNptT_4EmW1by0mROB1vSxpADhkrr6zLihjNiDO93SgeTIkkbutFfPWn0r0bU9ZTZkuboHICXSlcNJF-9S1c1D-jFLJCw2u9kDboZHM0yWL0kL0vO3zGq6RPiAX2dKrVt2FRhkVaiDgLVMpWh6UP4Ohsz_0jZRTpG31NxI" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <span className="material-icons text-white">play_circle</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-sm">Lower Limb Flexion</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">15 mins • 2 sets</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-[10px] font-bold">MON, WED, FRI</span>
                </div>
              </div>
              <button className="text-slate-400">
                <span className="material-icons">more_vert</span>
              </button>
            </div>
          </div>
        </section>

        <section className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-800/50 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
            <span className="material-icons">cloud_done</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-200">Cloud Sync Status</h4>
            <p className="text-xs text-blue-700 dark:text-blue-300">All session reports successfully stored.</p>
          </div>
          <span className="text-[10px] font-bold text-blue-500">SYNCED</span>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <button className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center gap-2 transition-active active:scale-95">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-icons">assessment</span>
            </div>
            <span className="text-sm font-medium">Session Logs</span>
          </button>
          <button className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center gap-2 transition-active active:scale-95">
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
              <span className="material-icons">notification_important</span>
            </div>
            <span className="text-sm font-medium">Alert History</span>
          </button>
        </section>
      </main>

      <nav className="fixed bottom-0 w-full bg-surface-light/80 dark:bg-surface-dark/80 ios-blur border-t border-slate-200 dark:border-slate-800 px-8 py-3 flex justify-between items-center z-50">
        <button className="flex flex-col items-center text-slate-400 dark:text-slate-500">
          <span className="material-icons">dashboard</span>
          <span className="text-[10px] mt-1 font-medium">Overview</span>
        </button>
        <button className="flex flex-col items-center text-primary">
          <span className="material-icons">edit_calendar</span>
          <span className="text-[10px] mt-1 font-medium">Plan</span>
        </button>
        <div className="relative -top-6">
          <button
            onClick={() => setShowModal(true)}
            className="h-14 w-14 bg-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center text-white ring-4 ring-background-light dark:ring-background-dark"
          >
            <span className="material-icons text-3xl">add</span>
          </button>
        </div>
        <button className="flex flex-col items-center text-slate-400 dark:text-slate-500">
          <span className="material-icons">groups</span>
          <span className="text-[10px] mt-1 font-medium">Patients</span>
        </button>
        <button className="flex flex-col items-center text-slate-400 dark:text-slate-500">
          <span className="material-icons">settings</span>
          <span className="text-[10px] mt-1 font-medium">Settings</span>
        </button>
      </nav>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-[60] flex items-end" onClick={() => setShowModal(false)}>
          <div className="bg-surface-light dark:bg-surface-dark w-full rounded-t-3xl p-6 pb-12 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>
            <h2 className="text-xl font-bold mb-4">Assign Exercise</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Video Title</label>
                <input className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary" placeholder="Enter title..." type="text" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Reps/Sets</label>
                  <input className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary" placeholder="e.g. 10x3" type="text" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Duration</label>
                  <input className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary" placeholder="e.g. 5 min" type="text" />
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-full bg-primary text-white font-bold py-4 rounded-2xl mt-4 shadow-lg shadow-primary/20"
              >
                Upload & Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanManagement;
