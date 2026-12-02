import React from 'react';
import { 
    UserGroupIcon, 
    ShieldCheckIcon, 
    ClockIcon,
    StarIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/20/solid';

export default function AuthBranding({ mode = 'signup'}) {
     const isLoginMode = mode === 'login';
    const features = [
        {
            icon: <ShieldCheckIcon className="h-6 w-6 text-gray-700" />,
            title: "Secure & Reliable",
            description: "Your data is protected with enterprise-grade security and encrypted storage."
        },
        {
            icon: <UserGroupIcon className="h-6 w-6 text-gray-700" />,
            title: "Built for Property Managers",
            description: "Designed to simplify operations for estate managers, landlords, and real estate firms"
        },
        {
            icon: <ClockIcon className="h-6 w-6 text-gray-700" />,
            title: "Save Time & Increase Efficiency",
            description: "Automate tasks, reduce manual work, and focus on growth."
        }
    ];

    return (
        <div className="h-full flex flex-col justify-between px-8 lg:px-16 py-12 relative overflow-hidden">
            
           <div className="max-w-lg z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-white mb-6 shadow-sm">
                    <UserGroupIcon className="h-4 w-4 text-gray-500" />
                    <span className="text-xs font-semibold text-gray-700">
                        {isLoginMode ? 'Welcome Back' : 'Join EstateSync'}
                    </span>
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
                    {isLoginMode 
                        ? 'Sign in to your EstateSync account' 
                        : 'Create your account and start managing estates effortlessly'}
                </h1>
                <p className="text-gray-600 text-base leading-relaxed mb-10">
                    {isLoginMode 
                        ? 'Access your dashboard to manage properties, tenants, payments, and estate operations in one place.'
                        : 'Streamline property management, track payments, handle maintenance, and keep your community connected in one place.'}
                </p>

                
                <div className="w-full bg-white border border-gray-200 rounded-xl shadow-sm h-48 mb-10 p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <div className="h-4 w-24 bg-gray-100 rounded"></div>
                        <div className="flex gap-1">
                            <div className="h-3 w-3 rounded-full bg-gray-200"></div>
                            <div className="h-3 w-3 rounded-full bg-gray-200"></div>
                            <div className="h-3 w-3 rounded-full bg-gray-200"></div>
                        </div>
                    </div>
                    <div className="flex gap-3 h-full">
                        <div className="w-12 border-r border-gray-100 flex flex-col gap-2 pt-2">
                            {[...Array(4)].map((_, i) => <div key={i} className="h-4 w-4 rounded-full bg-gray-100"></div>)}
                        </div>
                        <div className="flex-1 flex gap-3">
                            <div className="flex-1 border border-gray-100 rounded-lg bg-gray-50 p-2">
                                <div className="text-[10px] text-gray-400">Total Properties</div>
                                <div className="font-bold text-gray-800">128</div>
                            </div>
                            <div className="flex-1 border border-gray-100 rounded-lg bg-gray-50 p-2">
                                <div className="text-[10px] text-gray-400">Monthly Revenue</div>
                                <div className="font-bold text-gray-800">₦4,560,000</div>
                            </div>
                        </div>
                    </div>
                </div>

                
                <div className="space-y-6 mb-12">
                    {features.map((feature, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 border border-gray-200">
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900">{feature.title}</h3>
                                <p className="text-sm text-gray-500 mt-1">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

              
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative z-10">
                    <div className="text-4xl text-gray-300 font-serif absolute top-4 left-4">“</div>
                    <p className="text-sm text-gray-700 relative z-10 pl-6 leading-relaxed mb-4">
                        "EstateSync has transformed how we manage our properties. Rent collection is now seamless and reports are just a click away!"
                    </p>
                    <div className="pl-6">
                        <div className="flex gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                                <StarIconSolid key={i} className="h-4 w-4 text-gray-900" />
                            ))}
                        </div>
                        <p className="text-xs font-bold text-gray-900">Adedola B.</p>
                        <p className="text-xs text-gray-500">Property Manager</p>
                    </div>
                </div>
            </div>

            
            <div className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none flex items-end">
          
            </div>
        </div>
    );
}