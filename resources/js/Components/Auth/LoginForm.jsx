import React from 'react';
import { EnvelopeIcon, LockClosedIcon, EyeSlashIcon, ShieldCheckIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

import InputError from '@/Components/InputError';
import { GoogleIcon, AppleIcon } from '@/Components/Icons';
import { Link } from '@inertiajs/react';

export default function LoginForm({ data, setData, submit, errors, processing }) {
    return (
        <div className="w-full max-w-[500px] mx-auto py-12">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
                <p className="text-gray-500 mt-2 text-sm">Please enter your details to sign in.</p>
            </div>

            {/* Reused Social Button Elements */}
            <div className="space-y-3 mb-6">
                <button type="button" className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    <GoogleIcon className="h-5 w-5"/>
                    Continue with Google
                </button>
                <button type="button" className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    <AppleIcon className="h-5 w-5"/>
                    Continue with Apple
                </button>
            </div>

            <div className="relative flex items-center py-5">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-semibold tracking-wider">OR</span>
                <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <form onSubmit={submit} className="space-y-5">
                {/* Email Input */}
                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Enter your email address"
                            className="block w-full pl-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                            required
                        />
                    </div>
                    <InputError message={errors.email} className="mt-2" />
                </div>

                {/* Password Input */}
                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LockClosedIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Enter your password"
                            className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                            required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                            <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                        </div>
                    </div>
                    <InputError message={errors.password} className="mt-2" />
                </div>

                {/* Remember Me & Forgot Password Utilities */}
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                        <input
                            id="remember_me"
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="w-4 h-4 border border-gray-300 rounded bg-white focus:ring-3 focus:ring-gray-300 text-gray-900"
                        />
                        <label htmlFor="remember_me" className="ml-2 text-sm font-medium text-gray-900 cursor-pointer">
                            Remember me
                        </label>
                    </div>
                    <Link href="/forgot-password" className="text-sm font-medium text-gray-900 underline hover:text-black">
    Forgot password?
</Link>
                </div>

                {/* Sign In Trigger Button */}
                <button 
                    type="submit" 
                    disabled={processing}
                    className="w-full py-3 px-4 bg-[#1e2329] hover:bg-black text-white text-sm font-semibold rounded-lg shadow transition-colors mt-6"
                >
                    Sign In
                </button>

                <div className="mt-8 p-4 bg-gray-50 border border-gray-100 rounded-xl text-center text-xs text-gray-500">
                    Secure login • Your data is always protected
                </div>
            </form>

            <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex-shrink-0 h-12 w-12 bg-gray-200/60 rounded-xl flex items-center justify-center">
                    <ShieldCheckIcon className="h-6 w-6 text-gray-700" />
                </div>
                <div className="flex-1">
                    <h3 className="text-base font-bold text-gray-900">New to EstateSync?</h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Create an account to start managing your estates effortlessly.
                    </p>
                </div>
                
            </div>
            
            {/* We place the button outside the flex-row text block so it aligns neatly underneath, or alongside on very wide screens depending on preference. Based on the wireframe, it stacks. */}
            <div className="mt-4 px-6 pb-6">
                <Link 
                    href="/register" 
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 bg-white rounded-lg text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                >
                    Create Account
                    <ArrowRightIcon className="h-4 w-4" />
                </Link>
            </div>

        </div>
    );
}