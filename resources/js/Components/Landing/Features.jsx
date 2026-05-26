import React from 'react';
import {
    UsersIcon,
    CreditCardIcon,
    WrenchScrewdriverIcon,
    UserPlusIcon,
    ChartBarIcon,
    ShieldCheckIcon
} from '@heroicons/react/24/outline';

const featuresList = [
    {
        title: 'Tenant Management',
        description: 'Store tenant information, lease details, and important documents securely.',
        icon:<UsersIcon className="w-6 h-6"/>,
        iconColor: 'text-blue-600',
        bgColor: 'bg-blue-50'
    },
    {
        title: 'Rent Collection',
        description: 'Track rent payments, send reminders, and recieve payments effortlessly.',
        icon: <CreditCardIcon className="w-6 h-6" />,
        iconColor: 'text-emerald-600',
        bgColor: 'bg-emerald-50'
    },
    {
        title:'Maintenance Request',
        description:'Tenants can submit request and you can track and resolve issues faster.',
        icon: <WrenchScrewdriverIcon className="w-6 h-6" />,
        iconColor: 'text-amber-600',
        bgColor: 'bg-amber-50'
    },
    {
        title:'Visitor Tracking',
        description: 'Manage visitor access, log entries, and improve estate security.',
        icon: <UserPlusIcon className="w-6 h-6" />,
        iconColor: 'text-indigo-600',
        bgColor: 'bg-indigo-50'
    },
    {
        title:'Financial Reports',
        description:'Generate reports, analyze revenue, expenses, and cash flow.',
        icon: <ChartBarIcon className="w-6 h-6" />,
        iconColor: 'text-violet-600',
        bgColor: 'bg-violet-50'
    },
    {
        title:'Security Monitoring',
        description:'Monitor activities and get alerts to keep your estate safe and secure.',
        icon: <ShieldCheckIcon className="w-6 h-6" />,
        iconColor: 'text-rose-600',
        bgColor: 'bg-rose-50'
    }
];

export default function Features(){
    return (
        <section id="features" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">
                        Features
                    </h2>
                    <p className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Everything you need to manage your estates
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuresList.map((feature, index) =>(
                            <div key={index} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300">

                                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 ${feature.bgColor} ${feature.iconColor}`}>
                                    {feature.icon}
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-3">
                                    {feature.title}
                                </h3>
                                
                                <p className="text-slate-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                </div>
            </div>
        </section>
        
    )
}