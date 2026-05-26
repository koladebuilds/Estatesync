import React from 'react';
import {Link} from '@inertiajs/react';

export default function Hero(){
    return(
        <section className="relative bg-white/90 pt-32 bg-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
             
                    <div className ="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">

                         <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-6">
                            All-in-One Estate Mangement Platform
                         </div>

                         <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
                            Manages Estates <span className="text-blue-600">Smarter</span>
                         </h1>

                         <p className="mt-6 text-xl text-slate-600 leading-8">
                            Simplify tenant management, rent tracking, maintenance requests, and property operations from one centralized platform. Built for the Nigerian Market.
                         </p>

                        <div className="mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
                            <Link href={route('register')} className=" group rounded-full bg-slate-900 px-8 py-4 text-lg font-semibold text-white text-center shadow-lg hover:bg-blue-600 transition-all text-center">
                                 Start Free Trial<span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-2">
                                    →
                                 </span>
                            </Link>
                            <button className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-slate-900 ring-1 ring-slate-200 hover:ring-slate-300 transition-all flex items-center justify-center gap-2">
                                <span>Watch Demo</span>
                                <svg 
                                    className="w-6 h-6 text-slate-900" 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    strokeWidth="1.5" 
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                                </svg>
                            </button> 
                        </div>

                        <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
                            <div className="flex items-center gap-2"><svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>14-Day Free Trial</div>
                                                    <div className="flex items-center gap-2">
                                                        <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                </svg>
                                Secure & reliable
                            </div>
                        </div>
                    </div>
                      
                     <div className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6">
                        <div className="relative">
                            <div className="relative mx-auto w-full rounded-2xl shadow-2xl ring-1 ring-slate-900/10 overflow-hidden bg-slate-100">
                                <img
                                    src=""
                                    alt="EstateSync Dashboard Preview"
                                    className="w-full h-auto"
                                />
                            </div>
                        
                            <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-400 opacity-20 blur-3xl -z-10 rounded-full"></div>
                        </div>
                    </div>    
   
                </div>
            </div>
        </section>
    );
}