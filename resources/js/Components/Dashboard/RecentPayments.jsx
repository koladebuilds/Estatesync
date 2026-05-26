import React from 'react';

export default function RecentPayments() {
    const payments = [
        { id: 1, name: 'John Doe', date: 'May 20, 2024', amount: '₦120,000' },
        { id: 2, name: 'Jane Smith', date: 'May 20, 2024', amount: '₦120,000' },
        { id: 3, name: 'Mike Johnson', date: 'May 18, 2024', amount: '₦120,000' },
        { id: 4, name: 'Grace Ade', date: 'May 15, 2024', amount: '₦120,000' },
    ];

    const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900">Recent Payments</h3>
            </div>
            <div className="space-y-4">
                {payments.map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-bold border border-indigo-100">
                                {getInitials(p.name)}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{p.name}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{p.date}</p>
                            </div>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{p.amount}</p>
                    </div>
                ))}
            </div>
            <button className="w-full mt-6 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-sm font-semibold rounded-xl transition-colors">
                View All Transactions
            </button>
        </div>
    );
}