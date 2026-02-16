
import React from 'react';
import Sidebar from './Sidebar';

interface CustomerDashboardProps {
  navigateToRequest: () => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ navigateToRequest }) => {
  const categories = [
    { name: 'Car Repair', icon: 'directions_car', fixers: '12+', color: 'blue' },
    { name: 'Motorcycle', icon: 'moped', fixers: '8', color: 'blue' },
    { name: 'Electrical', icon: 'bolt', fixers: '15+', color: 'blue' },
    { name: 'Plumbing', icon: 'plumbing', fixers: '10', color: 'blue' },
    { name: 'Home Fixing', icon: 'home_repair_service', fixers: '20+', color: 'blue' },
    { name: 'Custom Request', icon: 'add', fixers: 'Tell us more', color: 'slate', dashed: true },
  ];

  return (
    <>
      <Sidebar title="FixIt" badge={3} />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background-light dark:bg-background-dark">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer">
              <span className="material-icons text-sm text-primary">location_on</span>
              <span className="text-xs font-medium">San Francisco, CA</span>
              <span className="material-icons text-sm">expand_more</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full relative">
              <span className="material-icons">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary font-semibold rounded-lg text-sm">
              <span className="material-icons text-sm">verified</span>
              Insured & Safe
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
          {/* Search & Hero */}
          <div className="max-w-4xl mx-auto text-center space-y-6 pt-4">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">What needs fixing today?</h1>
            <p className="text-slate-500 dark:text-slate-400">Find the most reliable repair experts in your local area in seconds.</p>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <span className="material-icons text-slate-400">search</span>
              </div>
              <input 
                className="block w-full pl-14 pr-32 py-5 bg-white dark:bg-slate-900 border-none rounded-2xl shadow-xl shadow-primary/5 focus:ring-2 focus:ring-primary text-lg" 
                placeholder="Try 'leaking pipe' or 'broken screen'..." 
                type="text"
              />
              <button 
                onClick={navigateToRequest}
                className="absolute right-3 top-2.5 bottom-2.5 px-6 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
              >
                Find Fixer
              </button>
            </div>
          </div>

          {/* Service Grid */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Popular Categories</h2>
              <button className="text-primary font-semibold text-sm hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat, idx) => (
                <div 
                  key={idx} 
                  onClick={navigateToRequest}
                  className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all cursor-pointer group flex flex-col items-center text-center ${cat.dashed ? 'border-dashed' : ''}`}
                >
                  <div className={`w-12 h-12 bg-blue-50 dark:bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <span className={`material-icons text-primary text-3xl`}>{cat.icon}</span>
                  </div>
                  <span className="font-bold text-sm">{cat.name}</span>
                  <span className="text-[11px] text-slate-400 mt-1">{cat.fixers}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Map Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Local Availability</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">24 active fixers near San Francisco right now</p>
              </div>
              <div className="flex items-center gap-2 bg-green-500/10 text-green-600 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Live Map
              </div>
            </div>
            <div className="relative h-[450px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl group">
              <img 
                className="w-full h-full object-cover opacity-60 dark:opacity-30 grayscale" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhHSmnpcvum80CFXsw9MOqPAKVizXKbMJ6Ts_U2pWwsWGFUiartIzGrm3yEbLiORglX5G2FtV4zxinhqFlWdEYWnwz6oZ4OlMuzxYBTlBTlZ_R5nIfN-5l-8XN1TgRo_dCcaSFXdoCiZEydnoBe-7aZA3-JNEFcKE0Sl7_DUsdF0wFOSAQC-tJO3Xp-ldyoiCpZrNI5Qu0t1dwgIG1Zb1S5XhaVzrSvkIa3N9Oe5OP1G95D7XBYc-8z4nhxxdXh4cC0aCeo1ktfRk" 
                alt="Map"
              />
              
              {/* Pins */}
              <div className="absolute top-1/4 left-1/3 text-primary animate-bounce">
                <span className="material-icons text-4xl">person_pin_circle</span>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary">
                <span className="material-icons text-4xl">person_pin_circle</span>
                {/* Popup Card */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 bg-white dark:bg-slate-900 p-3 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <img className="w-8 h-8 rounded-lg object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlueYZLJ8zbVl9pEl8464i5djWa9R6KdpQKWVUamlebGES6xqqBC3qT2tR0IO6oV7aYe_xMEWPGheA0Xw-CLGbEDVPISxtqw6AQPL3Wxjg76mt4W7-D3CUrJLxreQKlXfkMB5cqKL_yk2JrkLykagevG5Iel6KCmvgVb-Zlp1IGdvkogOwt01Xa08Oo39PuMThrBZ8xQE-yb7fZbWBiObjBo65AvoctvhT1UGWlY_jI3rjIVjXXmy6rmeo7P0QXD0Z3sysBClq31Q" alt="Pro" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold truncate leading-tight text-slate-800 dark:text-white">Marcus Rivera</p>
                      <p className="text-[10px] text-slate-400 truncate">Plumbing Expert</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-bold mb-2">
                    <span className="flex items-center gap-0.5 text-yellow-500"><span className="material-icons text-[12px]">star</span> 4.9</span>
                    <span className="text-slate-400">500m away</span>
                  </div>
                  <button onClick={navigateToRequest} className="w-full py-1.5 bg-primary text-white text-[10px] font-bold rounded-lg hover:bg-blue-600 transition-colors">Book Now</button>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-icons">add</span>
                </button>
                <button className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-icons">remove</span>
                </button>
                <button className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-icons">my_location</span>
                </button>
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 md:right-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 dark:border-slate-800 shadow-xl flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <img key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 object-cover" src={`https://picsum.photos/seed/${i + 10}/32/32`} alt="avatar" />
                  ))}
                </div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="font-bold text-slate-900 dark:text-white">+21 more</span> fixers active in your area
                </p>
              </div>
            </div>
          </section>

          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Verified Fixers', desc: 'All professionals undergo rigorous background checks.', icon: 'verified_user', color: 'blue' },
              { title: 'Secure Payments', desc: 'Only pay after the job is completed and approved.', icon: 'payments', color: 'green' },
              { title: '24/7 Support', desc: 'Our dedicated team is always here to assist you.', icon: 'support_agent', color: 'purple' },
            ].map((card, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-start gap-4 shadow-sm">
                <div className={`w-12 h-12 rounded-2xl bg-${card.color}-50 dark:bg-${card.color}-500/10 flex items-center justify-center text-${card.color}-500`}>
                  <span className="material-icons">{card.icon}</span>
                </div>
                <div>
                  <h3 className="font-bold mb-1">{card.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="h-10 bg-slate-100 dark:bg-slate-950 px-8 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> 482 Fixers Online</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> 1,293 Repairs Today</span>
          </div>
          <div className="flex items-center gap-4">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          </div>
        </footer>
      </main>
    </>
  );
};

export default CustomerDashboard;
