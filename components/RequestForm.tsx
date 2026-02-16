
import React, { useState, useEffect } from 'react';
import { Fixer } from '../types';

interface RequestFormProps {
  onBack: () => void;
  onFinish: () => void;
}

const RequestForm: React.FC<RequestFormProps> = ({ onBack, onFinish }) => {
  const [urgency, setUrgency] = useState('flexible');
  const [isMatching, setIsMatching] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsMatching(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const availableFixers: Fixer[] = [
    {
      id: '1',
      name: 'Elite Plumb & Repair',
      specialty: 'Plumbing Expert',
      rating: 4.9,
      reviews: 128,
      basePrice: 45,
      eta: 12,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhNoMJIrepKCuJDKBJjVMKCxGO5Upoaf93vxMbItA3iwtp6vbRcFHvP8G19qFtyfJQpSLDeJE-ozHsKjTMEd73QTa4WZ8YCJH0Mh2SqOX-kyGDqRGiBxq95fnjh6An3ygEVc0T2YamYHCn3XJO_s0qwJNcPvHweUjqfIGuE6SCXawfDlcpnJr9lB2HX_qu4lvydoPGhMG-BsksVTFe7ZaCmV4IS4cvR77lzLfD1Mld1TSsJOZl7at5048dwaNBLYVkJgNehFYConY',
      isTopRated: true
    },
    {
      id: '2',
      name: 'QuickFix Solutions',
      specialty: 'Electrical',
      rating: 4.7,
      reviews: 85,
      basePrice: 39,
      eta: 24,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzMe3oeI_RSPNJJqfQABD5ATLSnnV5t52ZOw3il8LDP325ykNOi1qZePHLdAZ1g-Ef5AKLXW5b9_9gQoksEUf9xCkNYy7K6we-ZcnnH34zrD0DTYopciq0uCuxlkktp6gybDasAAb4-a6a8M1DKhc_BC906_454eoR_P6zbD2l1BTf6qt37rioCJiCTui3BFoypk7LiK52dtztkGoNY10DsikTnT1KZF885qNjHGMneTtvx6t6eb0H_mtEIWeS8MwoD0LPFesW_Zw'
    },
    {
      id: '3',
      name: "Marco's Pro Repair",
      specialty: 'General Maintenance',
      rating: 4.5,
      reviews: 210,
      basePrice: 50,
      eta: 35,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3-QhCDzJxJPqu2u2VEFcckcXmQmBwzYFgn8Sm6PMd2uTltWHmrnrcq-KMQBA1qXJp2s9BmOWw53fSqeJnXdEX2icrYdMOJUmq4J3aCBLImDT-YKEU2FICo6SSdvK3qKJ8bRk9oBAOip0qcmbyH22j4eyCc8cCB12yyQWWhWi0MYqv38eDa3zlH2pXjoMQ66tbv14s4-tHRFaJzHaFlAzQ_QK4jDFb7zFNK8BgDhT5IYSxpa_QuA0_-8HWhlg0WjhOmP9B03wCNH8'
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark overflow-y-auto">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
            <div className="bg-primary p-2 rounded-lg">
              <span className="material-icons text-white">build</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">FixIt<span className="text-primary">Now</span></span>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-sm font-medium hover:text-primary transition-colors hidden md:block" href="#">How it works</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#" onClick={onBack}>My Requests</a>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <span className="material-icons text-primary">person</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Create Service Request</h1>
              <p className="text-slate-500 dark:text-slate-400">Tell us what needs fixing and we'll find the best match for you.</p>
            </div>

            {/* Step 1: Photos */}
            <section className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">1</span>
                <h2 className="text-lg font-semibold">Upload Photos</h2>
              </div>
              <div className="group relative border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 transition-all hover:border-primary/50 hover:bg-primary/5 cursor-pointer flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons text-slate-400 group-hover:text-primary">add_a_photo</span>
                </div>
                <div className="text-center">
                  <p className="font-medium text-slate-700 dark:text-slate-200">Drag and drop images or click to browse</p>
                  <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 10MB (Max 5 photos)</p>
                </div>
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" multiple />
              </div>
            </section>

            {/* Step 2: Description */}
            <section className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">2</span>
                <h2 className="text-lg font-semibold">Describe the issue</h2>
              </div>
              <div className="space-y-4">
                <textarea 
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-transparent focus:ring-primary focus:border-primary placeholder-slate-400" 
                  placeholder="E.g., My kitchen sink is leaking from the main pipe. I noticed a small puddle forming this morning..." 
                  rows={4}
                />
                <div>
                  <label className="block text-sm font-medium mb-3">Urgency Level</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'flexible', label: 'Flexible', sub: 'Next few days' },
                      { id: 'today', label: 'Today', sub: 'Within 24 hours' },
                      { id: 'emergency', label: 'Emergency', sub: 'Immediate help' },
                    ].map(opt => (
                      <label 
                        key={opt.id}
                        className={`relative flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-all ${urgency === opt.id ? 'border-primary bg-primary/5' : 'hover:border-primary'}`}
                      >
                        <input 
                          type="radio" 
                          className="sr-only" 
                          name="urgency" 
                          checked={urgency === opt.id}
                          onChange={() => setUrgency(opt.id)}
                        />
                        <div className="text-center">
                          <div className={`text-sm font-bold ${urgency === opt.id ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>{opt.label}</div>
                          <div className="text-[10px] text-slate-500 uppercase tracking-wider">{opt.sub}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Matching */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              {/* Radar Animation */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className={`material-icons text-primary ${isMatching ? 'animate-pulse' : ''}`}>radar</span>
                    {isMatching ? 'Finding nearby Fixers' : 'Found local experts'}
                  </h3>
                  <span className={`text-xs font-semibold px-2 py-1 bg-primary text-white rounded-full ${isMatching ? 'animate-pulse' : ''}`}>LIVE</span>
                </div>
                <div className="flex flex-col items-center py-4 space-y-3">
                  <div className="relative">
                    {isMatching && (
                      <div className="w-16 h-16 rounded-full bg-primary/20 animate-ping absolute inset-0"></div>
                    )}
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center relative z-10">
                      <span className="material-icons text-white">location_searching</span>
                    </div>
                  </div>
                  <p className={`text-sm text-slate-600 dark:text-slate-400 ${isMatching ? 'animate-pulse' : ''}`}>
                    {isMatching ? 'Scanning 5.4km radius...' : '3 experts ready to help'}
                  </p>
                </div>
              </div>

              {/* Fixer List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Available Pros Nearby</h3>
                  <span className="text-xs text-primary font-medium">{availableFixers.length} found</span>
                </div>

                {availableFixers.map(fixer => (
                  <div key={fixer.id} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex gap-4">
                      <img className="w-16 h-16 rounded-lg object-cover" src={fixer.image} alt={fixer.name} />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{fixer.name}</h4>
                            <div className="flex items-center gap-1 text-yellow-500">
                              <span className="material-icons text-sm">star</span>
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{fixer.rating}</span>
                              <span className="text-[10px] text-slate-400 font-normal ml-1">({fixer.reviews} reviews)</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-primary">${fixer.basePrice}</div>
                            <div className="text-[10px] text-slate-400">Base Price</div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <span className="material-icons text-xs">shuttle_taxi</span>
                            <span className="text-[11px] font-medium">ETA: {fixer.eta} mins</span>
                          </div>
                          {fixer.isTopRated && (
                            <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded font-bold uppercase tracking-tight">Top Rated</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button 
                  onClick={onFinish}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 group"
                >
                  Request Now
                  <span className="material-icons group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-4">
                  By clicking Request Now, you agree to our Terms of Service. You won't be charged until the service is complete.
                </p>
              </div>

              {/* Mini Map View */}
              <div className="rounded-xl overflow-hidden h-32 border border-slate-200 dark:border-slate-800">
                <div className="w-full h-full bg-slate-200 dark:bg-slate-800 relative">
                  <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-icons text-primary/40 text-4xl">map</span>
                  </div>
                  <div className="absolute top-4 left-10 w-3 h-3 rounded-full bg-primary border-2 border-white"></div>
                  <div className="absolute bottom-6 right-16 w-3 h-3 rounded-full bg-slate-400 border-2 border-white"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Help */}
      <div className="fixed bottom-6 right-6">
        <button className="w-14 h-14 rounded-full bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-primary hover:scale-110 transition-transform">
          <span className="material-icons">help_outline</span>
        </button>
      </div>
    </div>
  );
};

export default RequestForm;
