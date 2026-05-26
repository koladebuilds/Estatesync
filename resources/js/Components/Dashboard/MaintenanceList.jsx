import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function MaintenanceList({ role }) {
    const requests = [
        { id: 1, task: 'Leaky faucet', unit: 'Apt 12B', status: 'Open' },
        { id: 2, task: 'Broken window', unit: 'Apt 4A', status: 'In Progress' },
        { id: 3, task: 'AC not cooling', unit: 'Apt 9C', status: 'Open' },
        { id: 4, task: 'Light not working', unit: 'Apt 16D', status: 'Resolved' },
    ];

    const getStatusStyle = (status) => {
        switch(status) {
            case 'Resolved': return 'bg-gray-100 text-gray-500';
            case 'In Progress': return 'bg-amber-50 text-amber-600 border border-amber-100';
            default: return 'bg-indigo-50 text-indigo-600 border border-indigo-100';
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900">Maintenance Requests</h3>
                <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">View all</button>
            </div>
            
            {requests.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                    <CheckCircle2 className="w-12 h-12 text-emerald-200 mb-3" />
                    <p className="text-gray-900 font-medium">All caught up!</p>
                    <p className="text-sm text-gray-500">No active maintenance requests.</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {requests.map((req) => (
                        <div key={req.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group cursor-pointer">
                            <div>
                                <p className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{req.task}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{req.unit}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${getStatusStyle(req.status)}`}>
                                {req.status}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}