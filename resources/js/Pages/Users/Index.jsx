import React, { useState, useEffect } from 'react';
import { Head, usePage, useForm } from '@inertiajs/react';
import { UserPlus, Mail, Shield, CheckCircle, AlertTriangle, X, MoreVertical } from 'lucide-react';

import Sidebar from '@/Components/Dashboard/Sidebar';
import TopNav from '@/Components/Dashboard/TopNav';

export default function UsersIndex({ users, roles }) {
    const { auth, flash } = usePage().props;
    const currentUser = auth.user;

    // --- STATE MANAGEMENT ---
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [notification, setNotification] = useState(null);

    // --- NOTIFICATION LISTENER ---
    useEffect(() => {
        if (flash.success) {
            setNotification({ type: 'success', message: flash.success });
            const timer = setTimeout(() => setNotification(null), 5000);
            return () => clearTimeout(timer);
        } else if (flash.warning) {
            setNotification({ type: 'warning', message: flash.warning });
            const timer = setTimeout(() => setNotification(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    // --- FORM MANAGEMENT ---
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        role_id: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/create-users', {
            onSuccess: () => {
                reset();
                setIsDrawerOpen(false); // Close the drawer automatically on success!
            },
        });
    };

    // Helper function for user initials (Avatar fallback)
    const getInitials = (first, last) => `${first?.[0] || ''}${last?.[0] || ''}`.toUpperCase();

    return (
        <div className="flex h-screen bg-[#f8f9fa] font-sans overflow-hidden relative">
            <Head title="User Management" />
            <Sidebar userRole={currentUser.role} />

            <div className="flex-1 flex flex-col min-w-0">
                <TopNav user={currentUser} />

                <main className="flex-1 overflow-y-auto pb-12 relative">
                    
                    {/* DYNAMIC NOTIFICATION TOAST */}
                    {notification && (
                        <div className="absolute top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
                            {notification.type === 'success' ? (
                                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                                    <div>
                                        <p className="text-sm font-bold">Success</p>
                                        <p className="text-xs text-emerald-600 mt-0.5">{notification.message}</p>
                                    </div>
                                    <button onClick={() => setNotification(null)} className="ml-4 p-1 hover:bg-emerald-100 rounded-lg">
                                        <X className="w-4 h-4 text-emerald-600" />
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3">
                                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                                    <div>
                                        <p className="text-sm font-bold">Warning</p>
                                        <p className="text-xs text-amber-700 mt-0.5">{notification.message}</p>
                                    </div>
                                    <button onClick={() => setNotification(null)} className="ml-4 p-1 hover:bg-amber-100 rounded-lg">
                                        <X className="w-4 h-4 text-amber-600" />
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="max-w-7xl mx-auto p-6 lg:p-8">
                        {/* --- PAGE HEADER & ACTION BUTTON --- */}
                        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Team & Users</h1>
                                <p className="text-sm text-gray-500 mt-1">
                                    Manage tenants, staff, and admin access across your properties.
                                </p>
                            </div>
                            <button 
                                onClick={() => setIsDrawerOpen(true)}
                                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
                            >
                                <UserPlus className="w-4 h-4" strokeWidth={1.5} />
                                Add New User
                            </button>
                        </header>

                        {/* --- THE DATA TABLE --- */}
                        <div className="bg-white rounded-2xl border border-gray-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50/50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">User</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Joined</th>
                                            <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-100">
                                        {users.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" className="px-6 py-12 text-center text-gray-500 text-sm">
                                                    No users found. Click "Add New User" to get started.
                                                </td>
                                            </tr>
                                        ) : (
                                            users.map((user) => (
                                                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center gap-4">
                                                            <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center justify-center text-sm font-bold">
                                                                {getInitials(user.first_name, user.last_name)}
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-bold text-gray-900">{user.first_name} {user.last_name}</div>
                                                                <div className="text-sm text-gray-500">{user.email}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-800">
                                                            {user.role?.name || 'No Role'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {new Date(user.created_at).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <button className="text-gray-400 hover:text-gray-900 p-1 rounded-lg hover:bg-gray-100 transition-colors">
                                                            <MoreVertical className="w-5 h-5" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* --- SLIDE-OVER DRAWER (MODAL) --- */}
            {/* Backdrop */}
            {isDrawerOpen && (
                <div 
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setIsDrawerOpen(false)}
                />
            )}

            {/* Drawer Panel */}
            <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                
                {/* Drawer Header */}
                <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Add New User</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Send an invite to a new team member.</p>
                    </div>
                    <button 
                        onClick={() => setIsDrawerOpen(false)}
                        className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Drawer Body (Your Form) */}
                <div className="flex-1 overflow-y-auto p-6">
                    <form id="createUserForm" onSubmit={submit} className="space-y-6">
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input 
                                    type="text" 
                                    value={data.first_name}
                                    onChange={e => setData('first_name', e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                />
                                {errors.first_name && <p className="text-rose-500 text-xs mt-1">{errors.first_name}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input 
                                    type="text" 
                                    value={data.last_name}
                                    onChange={e => setData('last_name', e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                />
                                {errors.last_name && <p className="text-rose-500 text-xs mt-1">{errors.last_name}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-400" /> Email Address
                            </label>
                            <input 
                                type="email" 
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all placeholder:text-gray-400"
                            />
                            {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-gray-400" /> System Role
                            </label>
                            <select 
                                value={data.role_id}
                                onChange={e => setData('role_id', e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all"
                            >
                                <option value="">Select a role...</option>
                                {roles.map((role) => (
                                    <option key={role.id} value={role.id}>{role.name}</option>
                                ))}
                            </select>
                            {errors.role_id && <p className="text-rose-500 text-xs mt-1">{errors.role_id}</p>}
                        </div>

                    </form>
                </div>

                {/* Drawer Footer (Buttons pinned to bottom) */}
                <div className="p-6 border-t border-gray-100 bg-white">
                    <div className="flex items-center gap-3">
                        <button 
                            type="button" 
                            onClick={() => setIsDrawerOpen(false)}
                            className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            form="createUserForm"
                            disabled={processing}
                            className={`flex-1 flex justify-center items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {processing ? 'Sending...' : 'Send Invite'}
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}