import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { 
    Layout, Building2, Home, User, Wrench, 
    Receipt, CreditCard, Ticket, BarChart3, Settings, ChevronDown 
} from 'lucide-react';

export default function Sidebar({ userRole = 'Admin' }) { 
    const { url } = usePage();

    const menuItems = [
        { name: 'Dashboard', icon: Layout, href: '/dashboard', roles: ['Admin', 'Manager', 'Staff', 'Tenant'] },
        { name: 'Properties', icon: Building2, href: '/properties', roles: ['Admin', 'Manager', 'Staff'] },
        { name: 'Tenants', icon: Home, href: '/tenants', roles: ['Admin', 'Manager'] },
        { name: 'Tenancies', icon: User, href: '/tenancies', roles: ['Admin', 'Manager'] },
        { name: 'Maintenance', icon: Wrench, href: '/maintenance', roles: ['Admin', 'Manager', 'Staff', 'Tenant'] },
        { name: 'Invoices', icon: Receipt, href: '/invoices', roles: ['Admin', 'Manager'] },
        { name: 'Payments', icon: CreditCard, href: '/payments', roles: ['Admin', 'Manager', 'Tenant'] },
        { name: 'Gate Passes', icon: Ticket, href: '/gate-passes', roles: ['Admin', 'Manager', 'Staff', 'Tenant'] },
        { name: 'Reports', icon: BarChart3, href: '/reports', roles: ['Admin', 'Manager'] },
        { name: 'Settings', icon: Settings, href: '/settings', roles: ['Admin', 'Manager', 'Staff', 'Tenant'] },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 hidden lg:flex z-20 shrink-0">
            
          
            <div className="h-16 flex items-center justify-between px-6 mb-2 shrink-0 cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-700 tracking-tight">EstateSync</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>

      
            <nav className="flex-1 overflow-y-auto flex flex-col">
                {menuItems
                    .filter(item => !userRole || item.roles.includes(userRole)) // Enhanced Filter
                    .map((item) => {
                        const isActive = url === item.href || url.startsWith(item.href + '/');
                        
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-6 py-3 text-[14px] transition-all relative ${
                                    isActive 
                                    ? 'text-gray-900 bg-gray-100/80 font-medium' 
                                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                }`}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gray-800" />
                                )}
                                
                                <item.icon className={`w-5 h-5 ${
                                    isActive ? 'text-gray-800' : 'text-gray-400'
                                }`} strokeWidth={1.5} />
                                
                                {item.name}
                            </Link>
                        );
                })}
            </nav>
        </aside>
    );
}