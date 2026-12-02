import React from 'react';
import { Head, usePage } from '@inertiajs/react';


import Sidebar from '@/Components/Dashboard/Sidebar';
import TopNav from '@/Components/Dashboard/TopNav';
import StatCards from '@/Components/Dashboard/StatCards';
import RevenueChart from '@/Components/Dashboard/RevenueChart';
import MaintenanceList from '@/Components/Dashboard/MaintenanceList';
import RecentPayments from '@/Components/Dashboard/RecentPayments';
import EstateSetupOnboarding from './Onboarding/EstateSetupOnboarding';
import BlockSetupOnboarding from './Onboarding/BlockSetupOnboarding';
import UnitSetupOnboarding from './Onboarding/UnitSetupOnboarding';

export default function Dashboard() {

    const { auth, workspace } = usePage().props;
    const user = auth.user;

    const activeEstate = workspace.active_estate;
   
    const showFinancials = ['Admin', 'Manager'].includes(user.role.name);

    if(!activeEstate){
        return <EstateSetupOnboarding/>;
    }

    if(activeEstate.blocks_count === 0){
        return <BlockSetupOnboarding activeEstate={activeEstate} />;
    }

    if(activeEstate.units_count === 0){
        return <UnitSetupOnboarding activeEstate={activeEstate} />;
    }


    return (
        
        <div className="flex h-screen bg-[#f8f9fa] font-sans overflow-hidden">
            <Head title="Dashboard" />

            <Sidebar/>

            <div className="flex-1 flex flex-col min-w-0">
      
                <TopNav user={user} />

                <main className="flex-1 overflow-y-auto pb-12">
                    <div className="max-w-[1600px] mx-auto p-6 lg:p-8">
                        
                        <header className="mb-8 flex justify-between items-end">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Overview</h1>
                                <p className="text-sm text-gray-500 mt-1">
                                   Welcome back, {user?.first_name || 'Admin'}. Here is what's happening today.
                                </p>
                                <p>
                                    {/* {JSON.stringify(usePage().props)} */}
                                </p>
                            </div>
                            
                            {showFinancials && (
                                <button className="hidden sm:flex bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm items-center gap-2">
                                    + Add New
                                </button>
                            )}
                        </header>

                        <StatCards role={user.role} />

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
                            
                            <div className={`space-y-6 ${showFinancials ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
                                {showFinancials && <RevenueChart />}
                                <MaintenanceList role={user.role.name} />
                            </div>

                            {showFinancials && (
                                <div className="lg:col-span-4 flex flex-col">
                                    <RecentPayments />
                                </div>
                            )}

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}