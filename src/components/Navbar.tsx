import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex justify-between items-center z-50">
      <button
        onClick={() => navigate('/dashboard')}
        className={`flex flex-col items-center group relative px-3 ${isActive('/dashboard') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined text-2xl font-bold ${isActive('/dashboard') ? 'fill-1' : ''}`}>grid_view</span>
        <span className={`text-[10px] font-black mt-1`}>Home</span>
        {isActive('/dashboard') && <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>}
      </button>

      <button
        onClick={() => navigate('/exercise')}
        className={`flex flex-col items-center group ${isActive('/exercise') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className="material-symbols-outlined text-2xl group-active:scale-90 transition-transform">exercise</span>
        <span className="text-[10px] font-bold mt-1">Exercises</span>
      </button>

      <button
        onClick={() => navigate('/insights')}
        className={`flex flex-col items-center group ${isActive('/insights') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className="material-symbols-outlined text-2xl group-active:scale-90 transition-transform">analytics</span>
        <span className="text-[10px] font-bold mt-1">Insights</span>
      </button>

      <button className="flex flex-col items-center text-slate-400 dark:text-slate-500 group relative">
        <span className="material-symbols-outlined text-2xl group-active:scale-90 transition-transform">forum</span>
        <span className="text-[10px] font-bold mt-1">Care</span>
        <span className="absolute top-0 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
      </button>
    </nav>
  );
};

export default Navbar;
