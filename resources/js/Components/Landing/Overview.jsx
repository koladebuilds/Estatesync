import React from 'react';
import {CheckIcon} from '@heroicons/react/24/outline';

const benefits = [
    "Real-time occupancy overview",
    "Payment tracking & analytics",
    "Maintenance ticket monitoring",
    "Tenant activity and communication"
];

export default function Overview() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    
                    <div className="mb-12 lg:mb-0">
                        <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">
                            Overview
                        </h2>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
                            See Everything In One Dashboard
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed mb-8">
                            Get real-time insights into your properties, tenants, payments, and operations. Make data-driven decisions with powerful analytics.
                        </p>

                        
                        <ul className="space-y-4">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-center text-slate-700">
                                    <CheckIcon className="flex-shrink-0 w-6 h-6 text-slate-900 mr-3" strokeWidth={2} />
                                    <span className="font-medium">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative">
                        <div className="relative rounded-2xl bg-slate-50 border border-slate-100 p-4 shadow-xl">
                            <img 
                                src="" 
                                alt="Analytics Dashboard View" 
                                className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                            />
                            
                            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-slate-200 opacity-50 blur-3xl -z-10 rounded-full"></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}