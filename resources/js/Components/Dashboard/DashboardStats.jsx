import React from 'react';

function StatCard({ title, value, subtext }) {
    return (
        <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
            {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
        </div>
    );
}

export default function DashboardStats({ role }) {
    if (role === 'Manager' || role === 'Admin') {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Occupied Units" value="85" subtext="↑ 2% from last month" />
                <StatCard title="Vacant Units" value="12" subtext="Active listings: 8" />
                <StatCard title="Pending Maintenance" value="7" subtext="3 urgent requests" />
                <StatCard title="Overdue Invoices" value="5" subtext="Total: ₦1,200,000" />
            </div>
        );
    }

    if (role === 'Staff') {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Assigned Tasks" value="3" />
                <StatCard title="Pending Repairs" value="14" />
                <StatCard title="Gate Passes (Today)" value="42" />
                <StatCard title="Reports Filed" value="1" />
            </div>
        );
    }

    // Default for Tenants
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Monthly Rent" value="₦450,000" subtext="Due in 8 days" />
            <StatCard title="Payment Status" value="Paid" subtext="Last: May 01" />
            <StatCard title="My Requests" value="1" subtext="In progress" />
            <StatCard title="Guest Passes" value="3" subtext="Valid today" />
        </div>
    );
}