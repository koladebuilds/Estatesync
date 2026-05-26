import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { 
    UserIcon, 
    EnvelopeIcon, 
    PhoneIcon, 
    LockClosedIcon,
    EyeSlashIcon,
    BuildingOfficeIcon
} from '@heroicons/react/24/outline';
import InputError from '@/Components/InputError';
import { GoogleIcon, AppleIcon } from '@/Components/Icons';

export default function RegisterForm({ data, setData, submit, errors, processing }) {
    const [accountType, setAccountType] = useState('individual');

    return (
        <div className="w-full max-w-[500px] mx-auto py-12">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Create your account</h2>
                <p className="text-gray-500 mt-2 text-sm">Fill in the details below to get started.</p>
            </div>

           
            <div className="space-y-3 mb-6">
                <button type="button" className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    <GoogleIcon className="h-5 w-5"/>
                    Sign up with Google
                </button>
                <button type="button" className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    
                   <AppleIcon className="h-5 w-5"/>
                    Sign up with Apple
                </button>
            </div>

            <div className="relative flex items-center py-5">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-semibold tracking-wider">OR</span>
                <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <form onSubmit={submit} className="space-y-5">
                
                
                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">First Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            placeholder="Enter your firstname"
                            className="block w-full pl-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                            required
                        />
                    </div>
                    <InputError message={errors.first_name} className="mt-2" />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">Last Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={data.last_name}
                            onChange={(e) => setData('last_name', e.target.value)}
                            placeholder="Enter your lastname"
                            className="block w-full pl-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                            required
                        />
                    </div>
                    <InputError message={errors.last_name} className="mt-2" />
                </div>

              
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

               
                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">Phone Number</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <PhoneIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Enter your phone number"
                            className="block w-full pl-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                        />
                    </div>
                </div>

               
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
                            placeholder="Create a password"
                            className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                            required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                            <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                        </div>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">Use 8+ characters with a mix of letters, numbers & symbols</p>
                    <InputError message={errors.password} className="mt-2" />
                </div>

               
                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1.5">Confirm Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LockClosedIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="Confirm your password"
                            className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                            required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                            <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                        </div>
                    </div>
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

               
                <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Account Type</label>
                    <div className="grid grid-cols-2 gap-4">
                        
                        
<button
    type="button"
    onClick={() => setData('account_type', 'individual')} // Updates Inertia form data
    className={`relative p-4 rounded-lg border text-left transition-all ${
        data.account_type === 'individual' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300 bg-white'
    }`}
>
    <div className="flex justify-between items-start mb-2">
        <UserIcon className="h-6 w-6 text-gray-900" />
        <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${data.account_type === 'individual' ? 'border-gray-900' : 'border-gray-300'}`}>
            {data.account_type === 'individual' && <div className="h-2 w-2 bg-gray-900 rounded-full"></div>}
        </div>
    </div>
    <div className="font-semibold text-sm text-gray-900">Individual</div>
    <div className="text-xs text-gray-500 mt-1">For landlords or individual property owners</div>
</button>


<button
    type="button"
    onClick={() => setData('account_type', 'company')} // Updates Inertia form data
    className={`relative p-4 rounded-lg border text-left transition-all ${
        data.account_type === 'company' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300 bg-white'
    }`}
>
    <div className="flex justify-between items-start mb-2">
        <BuildingOfficeIcon className="h-6 w-6 text-gray-900" />
        <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${data.account_type === 'company' ? 'border-gray-900' : 'border-gray-300'}`}>
            {data.account_type === 'company' && <div className="h-2 w-2 bg-gray-900 rounded-full"></div>}
        </div>
    </div>
    <div className="font-semibold text-sm text-gray-900">Company / Agency</div>
    <div className="text-xs text-gray-500 mt-1">For estate management companies and teams</div>
</button>
                    </div>
                </div>

               
                <div className="flex items-start mt-6">
                    <div className="flex items-center h-5">
                        <input
                            id="terms"
                            type="checkbox"
                            className="w-4 h-4 border border-gray-300 rounded bg-white focus:ring-3 focus:ring-gray-300 text-gray-900"
                            required
                        />
                    </div>
                    <label htmlFor="terms" className="ml-3 text-sm font-medium text-gray-900">
                        I agree to the <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>
                    </label>
                </div>

           
                <button 
                    type="submit" 
                    disabled={processing}
                    className="w-full py-3 px-4 bg-[#1e2329] hover:bg-black text-white text-sm font-semibold rounded-lg shadow transition-colors mt-4"
                >
                    Create Account
                </button>

                <p className="text-center text-xs text-gray-500 mt-4">
                    By creating an account, you agree to our <a href="#" className="underline">Terms and Conditions</a>.
                </p>

            </form>
        </div>
    );
}