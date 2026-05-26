import React from 'react';
import { PaperAirplaneIcon, BuildingOffice2Icon } from '@heroicons/react/24/outline';

const navigation = {
    product: [
        { name: 'Features', href: '#' },
        { name: 'Pricing', href: '#' },
        { name: 'Integrations', href: '#' },
        { name: 'Updates', href: '#' },
    ],
    company: [
        { name: 'About Us', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Contact Us', href: '#' },
    ],
    resources: [
        { name: 'Help Center', href: '#' },
        { name: 'Guides', href: '#' },
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
    ],
    social: [
        {
            name: 'Facebook',
            href: '#',
            icon: (props) => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
            ),
        },
        {
            name: 'Twitter',
            href: '#',
            icon: (props) => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
            ),
        },
        {
            name: 'LinkedIn',
            href: '#',
            icon: (props) => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
            ),
        },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
                
             
                <div className="xl:grid xl:grid-cols-4 xl:gap-8">
                    
                  
                    <div className="space-y-8 xl:col-span-1">
                    
                        <div className="flex items-center gap-2">
                            <BuildingOffice2Icon className="h-8 w-8 text-slate-900" />
                            <span className="text-xl font-bold text-slate-900 tracking-tight">EstateSync</span>
                        </div>
                        <p className="text-sm leading-6 text-slate-600 max-w-xs">
                            All-in-One estate management platform for modern property managers.
                        </p>
                        <div className="flex space-x-5">
                            {navigation.social.map((item) => (
                                <a key={item.name} href={item.href} className="text-slate-400 hover:text-slate-900 transition-colors">
                                    <span className="sr-only">{item.name}</span>
                                    <item.icon className="h-5 w-5" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                  
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8 xl:col-span-3 xl:mt-0">
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-3">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-slate-900">Product</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {navigation.product.map((item) => (
                                        <li key={item.name}>
                                            <a href={item.href} className="text-sm leading-6 text-slate-600 hover:text-slate-900 transition-colors">
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-slate-900">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {navigation.company.map((item) => (
                                        <li key={item.name}>
                                            <a href={item.href} className="text-sm leading-6 text-slate-600 hover:text-slate-900 transition-colors">
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-10 sm:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-slate-900">Resources</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {navigation.resources.map((item) => (
                                        <li key={item.name}>
                                            <a href={item.href} className="text-sm leading-6 text-slate-600 hover:text-slate-900 transition-colors">
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                       
                        <div className="md:col-span-1">
                            <h3 className="text-sm font-semibold leading-6 text-slate-900">Subscribe to our newsletter</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Get updates and tips on estate management.
                            </p>
                            <form className="mt-6 sm:flex sm:max-w-md w-full">
                                <label htmlFor="email-address" className="sr-only">Email address</label>
                                <div className="relative flex flex-grow items-stretch focus-within:z-10">
                                    <input
                                        type="email"
                                        name="email"
                                        id="email-address"
                                        autoComplete="email"
                                        required
                                        className="block w-full rounded-l-xl border-0 py-2.5 pl-4 pr-10 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-slate-900 sm:text-sm sm:leading-6"
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-xl px-4 py-2.5 text-sm font-semibold text-slate-600 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-colors"
                                >
                                    <PaperAirplaneIcon className="h-5 w-5" aria-hidden="true" />
                                </button>
                            </form>
                        </div>

                    </div>
                </div>

              
                <div className="mt-16 border-t border-slate-200 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-center text-xs leading-5 text-slate-500">
                        &copy; {new Date().getFullYear()} EstateSync. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}