import React from 'react';
import { CheckIcon } from '@heroicons/react/20/solid';

const tiers = [
    {
        name: 'Starter',
        price: '₦9,900',
        description: 'For small estate managers getting started.',
        features: [
            'Up to 20 units',
            'Tenant Management',
            'Rent Collection',
            'Maintenance Tracking'
        ],
        isPopular: false,
    },
    {
        name: 'Professional',
        price: '₦24,900',
        description: 'For growing estates and professionals.',
        features: [
            'Up to 100 units',
            'All Starter Features',
            'Financial Reports',
            'Visitor Tracking',
            'Priority Support'
        ],
        isPopular: true,
    },
    {
        name: 'Enterprise',
        price: '₦49,900',
        description: 'For large estates and organizations.',
        features: [
            'Unlimited units',
            'All Professional Features',
            'Advanced Analytics',
            'Custom Rules',
            'Dedicated Support'
        ],
        isPopular: false,
    }
];


function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
               
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-3">
                        Pricing
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                        Choose the plan that works for you
                    </h3>
                </div>

                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
                    {tiers.map((tier) => (
                        <div 
                            key={tier.name} 
                            className={classNames(
                                tier.isPopular ? 'ring-2 ring-slate-900 shadow-xl' : 'ring-1 ring-slate-200 shadow-sm',
                                'rounded-3xl p-8 bg-white relative flex flex-col'
                            )}
                        >
                           
                            {tier.isPopular && (
                                <span className="absolute top-0 right-6 -translate-y-1/2 bg-slate-100 text-slate-900 text-xs font-bold px-3 py-1 rounded-full ring-1 ring-slate-200">
                                    Popular
                                </span>
                            )}

                            
                            <div className="mb-8">
                                <h4 className="text-lg font-semibold text-slate-900 mb-4">
                                    {tier.name}
                                </h4>
                                <p className="flex items-baseline gap-x-1 mb-4">
                                    <span className="text-4xl font-extrabold text-slate-900">{tier.price}</span>
                                    <span className="text-sm font-medium text-slate-500">/month</span>
                                </p>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {tier.description}
                                </p>
                            </div>

                            
                            <ul className="flex-1 space-y-4 mb-8">
                                {tier.features.map((feature, index) => (
                                    <li key={index} className="flex items-start text-sm text-slate-700">
                                        <CheckIcon className="flex-shrink-0 w-5 h-5 text-slate-900 mr-3" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <a 
                                href="#" 
                                className={classNames(
                                    tier.isPopular 
                                        ? 'bg-slate-900 text-white hover:bg-slate-800' 
                                        : 'bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50',
                                    'mt-auto block w-full py-3 px-4 rounded-xl text-center font-semibold text-sm transition-colors'
                                )}
                            >
                                Get Started
                            </a>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}