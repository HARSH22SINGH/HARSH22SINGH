import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth: React.FC = () => {
  const [role, setRole] = useState<'patient' | 'caregiver'>('patient');
  const navigate = useNavigate();

  const handleSignIn = () => {
    if (role === 'patient') {
      navigate('/dashboard');
    } else {
      navigate('/plan');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary text-white mb-4 shadow-lg shadow-blue-500/30">
            <span className="material-icons-round text-5xl">healing</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">PhysioTrack</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Manage your recovery and exercises with ease.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            className={`role-btn flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 border-2 rounded-2xl transition-all duration-200 ios-shadow group ${
              role === 'patient' ? 'border-primary' : 'border-transparent'
            }`}
            onClick={() => setRole('patient')}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 group-active:scale-95 ${
              role === 'patient' ? 'bg-blue-50 dark:bg-blue-900/30' : 'bg-slate-50 dark:bg-slate-700/50'
            }`}>
              <span className={`material-icons-round text-3xl ${role === 'patient' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}>accessible</span>
            </div>
            <span className={`font-semibold ${role === 'patient' ? 'text-slate-800 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>Patient</span>
          </button>

          <button
            className={`role-btn flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 border-2 rounded-2xl transition-all duration-200 ios-shadow group ${
              role === 'caregiver' ? 'border-primary' : 'border-transparent'
            }`}
            onClick={() => setRole('caregiver')}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 group-active:scale-95 ${
              role === 'caregiver' ? 'bg-blue-50 dark:bg-blue-900/30' : 'bg-slate-50 dark:bg-slate-700/50'
            }`}>
              <span className={`material-icons-round text-3xl ${role === 'caregiver' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}>medical_services</span>
            </div>
            <span className={`font-semibold ${role === 'caregiver' ? 'text-slate-800 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>Caregiver</span>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 ios-shadow space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1 ml-1">Email Address</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">mail_outline</span>
                <input
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl focus:ring-2 focus:ring-primary dark:text-white transition-all"
                  placeholder="name@example.com"
                  type="email"
                />
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1 ml-1">Password</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">lock_open</span>
                <input
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl focus:ring-2 focus:ring-primary dark:text-white transition-all"
                  placeholder="••••••••"
                  type="password"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <span className="material-icons-round text-xl">visibility_off</span>
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 cursor-pointer">
              <input className="w-5 h-5 rounded-md border-slate-300 text-primary focus:ring-primary bg-slate-50 dark:bg-slate-900" type="checkbox" />
              <span>Remember me</span>
            </label>
            <a className="text-primary font-semibold hover:underline" href="#">Forgot password?</a>
          </div>
          <button
            onClick={handleSignIn}
            className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-blue-500/40 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
          >
            <span>Sign In</span>
            <span className="material-icons-round">arrow_forward</span>
          </button>
        </div>

        <div className="text-center space-y-6">
          <p className="text-slate-500 dark:text-slate-400">
            Don't have an account? <a className="text-primary font-bold hover:underline" href="#">Sign up</a>
          </p>
          <div className="flex items-center justify-center space-x-4 opacity-50">
            <div className="h-[1px] flex-1 bg-slate-300 dark:bg-slate-700"></div>
            <span className="text-xs font-bold uppercase tracking-widest">Or continue with</span>
            <div className="h-[1px] flex-1 bg-slate-300 dark:bg-slate-700"></div>
          </div>
          <div className="flex justify-center space-x-6">
            <button className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center ios-shadow active:scale-95 transition-all">
              <img alt="Google Logo" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4WHRe4PjEvxBLdCv02Pewl2Qb11gtSB-ud8PckwSCLtM4yht92eOQp4ON8t1m9Wh1BvPuwoeW6MpGTBK_5YDSNNlJUktMmZdptkajTZxgHRXSKu_vROBTKPlmT7K08eSPeL5ASIgUaL6Fxx4xTKLBBXsBW9Ee3KtLvLmpEs-o9RJWHlMbR0h3BaH2dCgbjYywyopr9eAacxCG19YcnuM-eGBUu3iSUEBoxc8eehyFq4FLnQ9laZkBjQ1xEZkYMf-Ehz-b7GPtsuI" />
            </button>
            <button className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center ios-shadow active:scale-95 transition-all">
              <img alt="Apple Logo" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIWUFdCjluNWqqy56eCViTwhraEdFOry9c1DshRPy_3a9KwmeU8jflVFYYUDOM4BnGup3Iqsu2igs9pRczka5D35fYMCLZT8carqGPvNUeBarJlT3LD4cMZB9ozhtDojZsz5cXiheqJIK38dstxwZZm6aLZP904tTrqoE7gKSiAYiC_7dshpIE99Ab61csxqsNiDwsdE8pJ2Oz0QDFr9bnukXo3QUCItpEw52Wma3dj6JnbqqgqBovqUzYnln2OlC87DX71VuGD_o" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
