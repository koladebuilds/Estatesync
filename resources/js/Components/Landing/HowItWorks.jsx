import React from 'react';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';

const steps = [
    {
        id: 1,
        title: 'Add Properties',
        description: 'Add your estates, units, and all property details.'
    },
    {
        id: 2,
        title: 'Invite Tenants',
        description: 'Add tenants and lease details to get started.'
    },
    {
        id: 3,
        title: 'Track & Collect Rent',
        description: 'Monitor payments, send reminders, and collect rent.'
    },
    {
        id: 4,
        title: 'Manage Operations',
        description: 'Handle maintenance, visitors, reports and more easily.'
    }
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-slate-50 border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
              
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">
                        How It Works
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Simple steps to better estate management
                    </h3>
                </div>

                
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-4">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.id}>
                            
                          
                            <div className="flex items-start gap-4 max-w-sm">
                               
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-bold text-blue-900">
                                    {step.id}
                                </div>
                                
                             
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-1">
                                        {step.title}
                                    </h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                           
                            {index !== steps.length - 1 && (
                                <div className="hidden lg:block text-slate-300 flex-shrink-0">
                                    <ArrowLongRightIcon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                            )}

                        </React.Fragment>
                    ))}
                </div>

            </div>
        </section>
    );
}