import React from 'react';
import { 
    TrendingUp, 
    TrendingDown, 
    AlertCircle, 
    ArrowRight,
    Building2,
    Users,
    Wrench,
    CreditCard
} from 'lucide-react';
import { Link } from '@inertiajs/react';


const StatCard = ({ title, value, icon: Icon, trend, trendType, subtitle, actionLink, actionText }) => {
    return (
        <div className="bg-white p-5 rounded-xl border border-gray-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-gray-100 transition-colors">
                        <Icon className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                    </div>
                    
                    {trend && (
                        <div className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            trendType === 'positive' ? 'bg-emerald-50 text-emerald-600' :
                            trendType === 'negative' ? 'bg-rose-50 text-rose-600' :
                            'bg-amber-50 text-amber-600'
                        }`}>
                            {trendType === 'positive' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {trend}
                        </div>
                    )}
                </div>

                <p className="text-[13px] font-medium text-gray-500 uppercase tracking-wider">{title}</p>
                <div className="mt-1 flex items-baseline gap-2">
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{value}</h2>
                </div>
                
                {subtitle && (
                    <p className="text-[12px] text-gray-400 mt-1.5 flex items-center gap-1">
                        {trendType === 'warning' && <AlertCircle className="w-3 h-3 text-amber-500" />}
                        {subtitle}
                    </p>
                )}
            </div>

            {actionLink && (
                <Link 
                    href={actionLink} 
                    className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between text-[12px] font-semibold text-gray-500 hover:text-gray-900 transition-colors group/link"
                >
                    {actionText}
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
            )}
        </div>
    );
};

export default function StatCards({ role }) {
    
    if (role === 'Admin' || role === 'Manager') {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard 
                    title="Portfolio Revenue" 
                    value="₦4.56M" 
                    icon={CreditCard}
                    trend="+12.5%" 
                    trendType="positive"
                    subtitle="vs last month"
                    actionLink="/payments"
                    actionText="View Revenue"
                />
                <StatCard 
                    title="Total Properties" 
                    value="128" 
                    icon={Building2}
                    subtitle="96% Occupancy rate"
                    actionLink="/properties"
                    actionText="Manage Units"
                />
                <StatCard 
                    title="Active Tenants" 
                    value="1,042" 
                    icon={Users}
                    trend="+4" 
                    trendType="positive"
                    subtitle="New move-ins this week"
                    actionLink="/tenants"
                    actionText="View Directory"
                />
                <StatCard 
                    title="Critical Tickets" 
                    value="8" 
                    icon={Wrench}
                    trend="High Priority" 
                    trendType="warning"
                    subtitle="Needs immediate attention"
                    actionLink="/maintenance"
                    actionText="Resolve Issues"
                />
            </div>
        );
    }

   
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard 
                title="Rent Balance" 
                value="₦0" 
                icon={CreditCard}
                trend="Paid" 
                trendType="positive"
                subtitle="Next due in 12 days"
                actionLink="/payments"
                actionText="View History"
            />
            <StatCard 
                title="Gate Passes" 
                value="2" 
                icon={Users}
                subtitle="Active guest entries"
                actionLink="/gate-passes"
                actionText="Request Pass"
            />
            <StatCard 
                title="Maintenance" 
                value="1" 
                icon={Wrench}
                trend="In Progress" 
                trendType="warning"
                subtitle="Leaky faucet (Apt 4B)"
                actionLink="/maintenance"
                actionText="Track Status"
            />
            <StatCard 
                title="Notifications" 
                value="4" 
                icon={AlertCircle}
                subtitle="Unread messages"
                actionLink="/messages"
                actionText="Read All"
            />
        </div>
    );
}