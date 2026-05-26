import React from 'react';
import { BuildingOfficeIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

export default function Cta() {
    return (
        <section className="py-4 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm">
                  
                    <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 lg:gap-8">
                        
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex-shrink-0">
                            <BuildingOfficeIcon className="w-10 h-10 text-slate-900" strokeWidth={1.5} />
                        </div>
                        
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                                Ready to Modernize Your Estate Operations?
                            </h2>
                            <p className="mt-3 text-slate-600 max-w-2xl text-sm md:text-base leading-relaxed">
                                Join hundreds of property managers using EstateSync to save time, 
                                increase efficiency, and grow their business.
                            </p>
                        </div>
                    </div>

            
                    <div className="flex-shrink-0 w-full md:w-auto mt-4 lg:mt-0">
                        <a 
                            href="#" 
                            className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors duration-200"
                        >
                            Get Started Free
                            <ArrowRightIcon className="ml-2 w-5 h-5" strokeWidth={2} />
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}