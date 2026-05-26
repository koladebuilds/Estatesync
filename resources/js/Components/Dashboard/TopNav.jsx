import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ChevronDown, LogOut, User as UserIcon, Settings } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function TopNav({ user }) {
    
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

   
    const initials = `${user?.first_name?.[0] || ''}${user?.last_name?.[0] || ''}`.toUpperCase() || 'U';

   
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-10">
         
            <div className="flex-1 max-w-xl relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search anything..." 
                    className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-16 text-sm text-gray-900 focus:ring-2 focus:ring-indigo-600/20 focus:bg-white transition-all placeholder:text-gray-400"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <kbd className="hidden sm:inline-block border border-gray-200 rounded px-2 py-0.5 text-[10px] font-semibold text-gray-400 bg-white shadow-sm">
                        ⌘K
                    </kbd>
                </div>
            </div>

            
            <div className="flex items-center gap-6 ml-4">
                <button className="relative p-2 text-gray-400 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-50">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                
            
                <div className="relative" ref={dropdownRef}>
                    
                    
                    <button 
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-3 cursor-pointer group focus:outline-none"
                    >
                        <div className="h-10 w-10 bg-gradient-to-tr from-gray-900 to-gray-700 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm group-hover:shadow transition-all">
                            {initials}
                        </div>
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-bold text-gray-900 leading-tight">{user?.first_name} {user?.last_name}</p>
                            <p className="text-xs text-gray-500 capitalize">{user?.role || 'Admin'}</p>
                        </div>
                       
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 hidden md:block ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                   
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 origin-top-right">
                        
                            <Link href="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <UserIcon className="w-4 h-4 text-gray-400" />
                                My Profile
                            </Link>
                            
                    
                            <Link href="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                <Settings className="w-4 h-4 text-gray-400" />
                                Settings
                            </Link>
                            
                            <div className="h-[1px] bg-gray-100 my-1"></div>
                            
                 
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
                            >
                                <LogOut className="w-4 h-4" />
                                Log Out
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}