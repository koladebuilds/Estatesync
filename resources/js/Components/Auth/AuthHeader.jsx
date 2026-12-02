import React from 'react';
import { Link } from '@inertiajs/react';
import { BuildingOffice2Icon } from '@heroicons/react/24/outline';

export default function AuthHeader({ mode = 'signup' }) {
    const isLoginMode = mode === 'login';

    return (
        <header className="w-full border-b border-gray-200 bg-white z-10 flex items-center justify-between px-6 py-4 lg:px-12">
            <Link href="/" className="flex items-center gap-2">
                <BuildingOffice2Icon className="h-7 w-7 text-gray-900" />
                <span className="text-xl font-bold text-gray-900 tracking-tight">
                    EstateSync
                </span>
            </Link>

            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-500 hidden sm:block">
                    {isLoginMode ? "Don't have an account?" : "Already have an account?"}
                </span>
                <Link 
                    href={isLoginMode ? route('register') : route('login')} 
                    className="text-sm font-semibold text-gray-900 border border-gray-300 rounded-md px-5 py-2 hover:bg-gray-50 transition-colors"
                >
                    {isLoginMode ? 'Sign up' : 'Log in'}
                </Link>
            </div>
        </header>
    );
}