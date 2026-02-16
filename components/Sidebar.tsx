
import React from 'react';

interface SidebarProps {
  title: string;
  badge?: number;
  isFixer?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ title, badge, isFixer = false }) => {
  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-20 shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-2 text-primary">
          <span className="material-icons text-3xl">{isFixer ? 'build' : 'construction'}</span>
          <span className="text-xl font-bold tracking-tight">{title}</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 mt-4">
        <a className="flex items-center gap-3 px-4 py-3 bg-primary text-white rounded-lg transition-all" href="#">
          <span className="material-icons text-[20px]">dashboard</span>
          <span className="font-medium">Dashboard</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-icons text-[20px]">{isFixer ? 'calendar_today' : 'assignment'}</span>
          <span className="font-medium">{isFixer ? 'Schedule' : 'My Requests'}</span>
          {badge && (
            <span className="ml-auto bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">{badge}</span>
          )}
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-icons text-[20px]">{isFixer ? 'mail' : 'history'}</span>
          <span className="font-medium">{isFixer ? 'Inbox' : 'History'}</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-icons text-[20px]">{isFixer ? 'payments' : 'favorite_border'}</span>
          <span className="font-medium">{isFixer ? 'Earnings' : 'Favorites'}</span>
        </a>
        
        <div className="pt-6 pb-2">
          <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Support</p>
        </div>
        <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-icons text-[20px]">help_outline</span>
          <span className="font-medium">Help Center</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all" href="#">
          <span className="material-icons text-[20px]">settings</span>
          <span className="font-medium">Settings</span>
        </a>
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
          <img 
            alt="User Profile" 
            className="w-10 h-10 rounded-full object-cover" 
            src={isFixer ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDYMuNZlio2L2sezx7Av37ZMKHDV1xQ4Qe4G2XXe4z48wzlFiIfhzODnrBUUmNtIHpqNixHuaBxWfNC9WeY60G2LJOxHwF6xDSKSrr9aEBbbN3WcXkX2U4wDG4VzWNWG-wteuus4W7xw3PrCyCkXxIWKZD0HQoe17wnN6S7cySdAME6itNt1YCMioFzvdj4fX9P6ou_xzn0OLAcO1GaIEhyzcC9BE9QoZiEIr4qn68Ut_aF_7dbo2-n5wSf0cOJ5ymxV1SrA6m-xHg" : "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ3k5E4HBR-nWf6KoqY-z0sy6wPDH8tHuJAKV3t_Rt1X34AnOm_08y8-rQMLBdF2xcDYmD-BtNKr6ZhxL_Xb03twWES0O1IJktww80-RPiCBDtlGEFeMie7zwB1GxyNrn_TYdF2SG8uDWB5amYTDm_5LkwWgE1SQh6J8Au3FLD-HJcqTgYEBkAvj3uPwrmkrg9M5MQj0XvKX9BGD2TNQ44yLW8qUeJOKYCFCwmcIEIHDXKvkws3hYgwerBTPxbaLn2IvUgh2rK5Xk"}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{isFixer ? 'Marcus Rivera' : 'Alex Johnson'}</p>
            <p className="text-xs text-slate-500 truncate">{isFixer ? 'Master Electrician' : 'Premium Member'}</p>
          </div>
          <button className="text-slate-400 hover:text-primary">
            <span className="material-icons text-[20px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
