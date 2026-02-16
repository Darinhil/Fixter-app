
import React from 'react';
import Sidebar from './Sidebar';
import { Job } from '../types';

interface FixerPortalProps {
  navigateToCustomer: () => void;
}

const FixerPortal: React.FC<FixerPortalProps> = ({ navigateToCustomer }) => {
  const jobs: Job[] = [
    { id: '1', customer: 'John Doe', initials: 'JD', serviceType: 'EV Charger Installation', time: 'Today, 02:30 PM', payout: 150.0, status: 'En Route' },
    { id: '2', customer: 'Mary Adams', initials: 'MA', serviceType: 'Circuit Breaker Repair', time: 'Today, 04:00 PM', payout: 95.0, status: 'Scheduled' },
    { id: '3', customer: 'Robert King', initials: 'RK', serviceType: 'Light Fixture Install', time: 'Tomorrow, 09:00 AM', payout: 60.0, status: 'Scheduled' },
  ];

  return (
    <>
      <Sidebar title="FixerPortal" isFixer badge={3} />
      <main className="flex-1 ml-0 lg:ml-0 p-8 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold">Welcome back, Marcus!</h2>
            <p className="text-slate-500">You have 4 jobs scheduled for today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-full border border-emerald-200 dark:border-emerald-800">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-700 dark:text-emerald-400 text-sm font-medium">Online & Active</span>
            </div>
            <button onClick={navigateToCustomer} className="p-2 text-slate-400 hover:text-primary transition-colors">
              <span className="material-icons">notifications</span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Stats */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-500 font-medium">Today's Earnings</span>
                <span className="material-icons text-primary">trending_up</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">$240.50</div>
              <div className="mt-2 flex items-center gap-1 text-xs text-emerald-500 font-medium">
                <span className="material-icons text-xs">arrow_upward</span>
                12% from yesterday
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-500 font-medium">Total Jobs</span>
                <span className="material-icons text-slate-400">check_circle</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">1,284</div>
              <p className="mt-2 text-xs text-slate-400">Lifetime completed repairs</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-500 font-medium">Rating</span>
                <span className="material-icons text-amber-400">star</span>
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-bold text-slate-900 dark:text-white">4.9</div>
                <div className="text-sm text-slate-400">/ 5.0</div>
              </div>
              <div className="mt-3 flex gap-0.5">
                {[1, 2, 3, 4, 5].map(i => <span key={i} className="material-icons text-amber-400 text-sm">star</span>)}
              </div>
            </div>
          </div>

          {/* Map & Job Queue */}
          <div className="col-span-12 lg:col-span-9 space-y-8">
            <div className="relative h-[450px] w-full bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden border border-primary/10 shadow-inner group">
              <img 
                className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDepIR8G4I_qoFAYYtnFEdHvV1Y9AbJRNKE9C8CLEXO6xzPdppU8he0RoP9zzF8J_tgeo5K1y-b66vlThTXb9M49AKu2TAAgf_5fm6vG2j0A5wjttUzjk7zWzM0DBYzWea2hciusdLFHohNuzeS7_TdZ40mkY9NYOLaa6RasYoc-Xww90bmu7WgjvNVxc9ielWJLDZrGVfeTmlDt-7MoJsrnr1HIHKgVc86csQz4nvYymwkXTLfzFgWCSoDu_jFK8YaVVK6lp5Isu4" 
                alt="Map"
              />
              
              {/* Current User Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full scale-[3] animate-ping"></div>
                  <div className="relative w-6 h-6 bg-primary border-2 border-white rounded-full shadow-lg"></div>
                </div>
              </div>

              {/* Request Marker */}
              <div className="absolute top-1/4 left-2/3 -translate-x-1/2 -translate-y-1/2">
                <div className="bg-white dark:bg-slate-900 p-1 rounded-full shadow-xl border-2 border-primary animate-bounce">
                  <span className="material-icons text-primary">location_on</span>
                </div>
              </div>

              {/* Floating Request Card */}
              <div className="absolute top-6 right-6 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-primary/20 overflow-hidden hidden md:block">
                <div className="bg-primary px-4 py-2 text-white text-xs font-bold uppercase tracking-wider">
                  New Request Nearby
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg text-slate-800 dark:text-white">Kitchen Rewiring</h4>
                      <p className="text-sm text-slate-500">1.2 miles away • Chicago, IL</p>
                    </div>
                    <div className="text-primary font-bold text-xl">$85.00</div>
                  </div>
                  <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <img className="w-10 h-10 rounded-full object-cover" src="https://picsum.photos/seed/sarah/40/40" alt="Customer" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">Sarah Jenkins</p>
                      <div className="flex text-amber-400 text-[10px]">
                        {[1, 2, 3, 4, 5].map(i => <span key={i} className="material-icons text-[12px]">star</span>)}
                        <span className="ml-1 text-slate-400">(42)</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 py-3 px-4 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      Reject
                    </button>
                    <button className="flex-1 py-3 px-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-shadow shadow-lg shadow-primary/20">
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Queue Table */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-primary/10 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-primary/10 flex justify-between items-center">
                <h3 className="font-bold text-lg">Current Job Queue</h3>
                <button className="text-primary text-sm font-semibold hover:underline">View All Schedule</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Service Type</th>
                      <th className="px-6 py-4">Time</th>
                      <th className="px-6 py-4">Payout</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/10">
                    {jobs.map(job => (
                      <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-xs">{job.initials}</div>
                            <span className="font-medium">{job.customer}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm">{job.serviceType}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{job.time}</td>
                        <td className="px-6 py-4 text-sm font-semibold">${job.payout.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                            job.status === 'En Route' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-primary"><span className="material-icons">more_vert</span></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default FixerPortal;
