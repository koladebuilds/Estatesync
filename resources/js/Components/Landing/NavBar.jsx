import React from 'react';
import {Link} from '@inertiajs/react';

export default function Navbar(){
    return(
        <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">
                <div className="flex justify-between h-20 items-center ">

                 
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            E
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                            EstateSync
                        </span>
                    </div>

                 
                    <div className="hidden md:flex items-center space-x-10">
                        <Link href="#home" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">
                            Home
                        </Link>
                        <Link href="#features" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">
                            Features
                        </Link>
                        <Link href="#pricing" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">
                            Pricing
                        </Link>
                        <Link href="#about" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">
                            About
                        </Link>
                    </div>

                   
                    <div className="flex items-center gap-4">
                        <Link href={route('login')} className="text-sm font-semibold text-slate-700 hover:text-blue-600 px-4 py-2">
                            Log in
                        </Link>
                        <Link href={route('register')} className="bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 px-6 py-3 rounded-full transition shadow-sm">
                        Get Started 
                        </Link>
                    </div>
                </div>
            </div>

        </nav>
    );
}