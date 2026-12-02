import React, { useState, useEffect } from 'react';
import { Head, usePage, Link, useForm } from '@inertiajs/react';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    MapPin,
    Building,
    BedDouble,
    Bath,
    Home,
    Layers,
    X,
    CheckCircle,
    AlertCircle,
    Loader2,
    Edit,
    Trash2
} from 'lucide-react';

import Sidebar from '@/Components/Dashboard/Sidebar';
import TopNav from '@/Components/Dashboard/TopNav';

export default function PropertiesIndex({ units, unitTypes = [], unitStatuses = [], states=[] }) {
    const { auth, flash, workspace } = usePage().props;
    const currentUser = auth.user;
    const [editingUnit, setEditingUnit] = useState(null);

    const openCreateDrawer = () => {
        setEditingUnit(null);
        reset();
        setData('is_new_location', false);
        setIsDrawerOpen(true);
    };

    const openEditDrawer = (unit) => {
        setEditingUnit(unit);
        setData({
            is_new_location:false, 
            new_estate_name: '', 
            new_estate_city: '',
            new_estate_state_id: '',
            new_block_name: '',
            estate_id: unit.estate_id || '',
            new_block_name: '',
            estate_id: unit.estate_id || '',
            block_id: unit.block_id || '',
            title: unit.title || '',
            unit_code: unit.unit_code || '',
            unit_type_id: unit.unit_type_id || '',
            unit_status_id: unit.unit_status_id || '',
            bedrooms: unit.bedrooms?.toString() || '0',
            bathrooms: unit.bathrooms?.toString() || '0',
            bathrooms: unit.bathrooms?.toString() || '0', 
            floor_number: unit.floor_number?.toString() || '0',
        });
        setIsDrawerOpen(true);
        setActiveDropdown(null);
    }

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [flashBanner, setFlashBanner] = useState(null);

    useEffect(() => {
        if (flash?.success) {
            setFlashBanner({ type: 'success', message: flash.success });
            const timer = setTimeout(() => setFlashBanner(null), 5000);
            return () => clearTimeout(timer);
        }
        if (flash?.error) {
            setFlashBanner({ type: 'error', message: flash.error });
            const timer = setTimeout(() => setFlashBanner(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash?.success, flash?.error]);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        is_new_location: false,
        new_estate_name:'',
        new_estate_city:'',
        new_estate_address:'',
        new_estate_state_id:'',
        new_block_name:'',
        estate_id: '',
        block_id: '',
        title: '',
        unit_code: '',
        unit_type_id: '',
        unit_status_id: '',
        bedrooms: '0',
        bathrooms: '0',
        floor_number: '0',
    });

    const [filteredBlocks, setFilteredBlocks] = useState([]);
    const [loadingBlocks, setLoadingBlocks] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        if (data.estate_id) {
            setLoadingBlocks(true);
            fetch(`/api/estates/${data.estate_id}/blocks`)
                .then((res) => res.json())
                .then((blocksData) => {
                    setFilteredBlocks(blocksData);
                    if(!data.block_id || !blocksData.find(b => b.id.toString() === data.block_id.toString())){
                        setData('block_id', '');
                    }
                    setLoadingBlocks(false);
                })
                .catch(() => {
                    setFilteredBlocks([]);
                    setLoadingBlocks(false);
                });
        } else {
            setFilteredBlocks([]);
            setData('block_id', '');
        }
    }, [data.estate_id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(editingUnit){
            put(route('units.update', editingUnit.id), {
                onSuccess: () => {
                    reset();
                    setIsDrawerOpen(false);
                    setEditingUnit(null);
                },
            });
        }else{
            post(route('units.store'), {
            onSuccess: () => {
                reset();
                setIsDrawerOpen(false);
            },
        });
        }
        
    };

    const getInitials = (title) => {
        if (!title) return '?';
        const words = title.trim().split(/\s+/);
        if (words.length >= 2) {
            return (words[0][0] + words[1][0]).toUpperCase();
        }
        return title.slice(0, 2).toUpperCase();
    };

    const getStatusPillStyles = (statusName) => {
        const name = (statusName || '').toLowerCase();
        if (name === 'occupied' || name === 'rented') {
            return 'bg-emerald-50 text-emerald-700 border-emerald-200';
        }
        if (name === 'vacant' || name === 'available') {
            return 'bg-gray-100 text-gray-700 border-gray-200'; // Changed to standard gray for Vacant
        }
        if (name === 'maintenance' || name === 'under maintenance') {
            return 'bg-amber-50 text-amber-700 border-amber-200';
        }
        return 'bg-gray-50 text-gray-600 border-gray-200';
    };

    const unitData = units?.data ?? [];

    return (
        <div className="flex h-screen bg-[#f8f9fa] font-sans overflow-hidden relative">
            <Head title="Properties — Units" />

            <Sidebar userRole={currentUser.role} />

            <div className="flex-1 flex flex-col min-w-0">
                <TopNav user={currentUser} />

                <main className="flex-1 overflow-y-auto pb-12 relative">
                    <div className="max-w-[1600px] mx-auto p-6 lg:p-8">
                        
                        {/* Flash Banner */}
                        {flashBanner && (
                            <div
                                className={`fixed top-4 right-4 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-lg border animate-in slide-in-from-right ${
                                    flashBanner.type === 'success'
                                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                        : 'bg-rose-50 border-rose-200 text-rose-800'
                                }`}
                            >
                                {flashBanner.type === 'success' ? (
                                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                                ) : (
                                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                                )}
                                <span className="text-sm font-semibold">{flashBanner.message}</span>
                                <button
                                    onClick={() => setFlashBanner(null)}
                                    className="ml-2 p-1 rounded-lg hover:bg-black/5 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        )}

                        {/* <pre>
        {JSON.stringify(usePage().props, null, 2)}
    </pre> */}

                        {/* Header */}
                        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                                    Properties
                                </h1>
                                <p className="text-sm text-gray-500 mt-1">
                                    Manage units across estates, blocks, and floors in your portfolio.
                                </p>
                            </div>
                            <button
                                onClick={(openCreateDrawer)}
                                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
                            >
                                <Plus className="w-4 h-4" strokeWidth={1.5} />
                                Add New Unit
                            </button>
                        </header>

                        {/* Search & Filter */}
                        <div className="bg-white p-4 rounded-2xl border border-gray-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)] mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
                            <div className="relative w-full sm:max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search by unit title or code..."
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                />
                            </div>
                            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
                                <Filter className="w-4 h-4" />
                                Filters
                            </button>
                        </div>

                        {/* Flattened Master Table */}
                        {unitData.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-gray-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)] p-12 text-center flex flex-col items-center">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                    <Home className="w-8 h-8 text-gray-400" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">No units yet</h3>
                                <p className="text-gray-500 mt-1 max-w-sm">
                                    You haven't provisioned any units in your portfolio. Click "Add New Unit" above to get started.
                                </p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl border border-gray-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-100 bg-gray-50/50">
                                            <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Unit Details</th>
                                            <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                                            <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Specifications</th>
                                            <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Financials</th>
                                            <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="text-right px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-50">
                                        {unitData.map((unit) => (
                                            <tr key={unit.id} className="hover:bg-gray-50/50 transition-colors group">
                                                
                                                {/* 1. Unit Details */}
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center shrink-0">
                                                            <span className="text-xs font-bold text-white">
                                                                {getInitials(unit.title)}
                                                            </span>
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="font-semibold text-gray-900 truncate">
                                                                {unit.title}
                                                            </p>
                                                            <p className="text-xs text-gray-400 font-mono mt-0.5">
                                                                {unit.unit_code}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* 2. Location Hierarchy */}
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-medium text-gray-900">{unit.estate?.name ?? '—'}</p>
                                                    <div className="flex items-center gap-1.5 mt-0.5">
                                                        <Building className="w-3.5 h-3.5 text-gray-400" />
                                                        <span className="text-xs text-gray-500">{unit.block?.name ?? '—'}</span>
                                                    </div>
                                                </td>

                                                {/* 3. Consolidated Specifications */}
                                                {/* 3. Consolidated Specifications */}
<td className="px-6 py-4">
    <div className="flex items-center gap-3 text-sm text-gray-700">
        
        {/* The Unit Type Badge */}
        <span className="font-medium bg-gray-100 px-2 py-0.5 rounded text-xs">
            {unit.type?.name ?? 'No Type'}
        </span>

        {/* Clear Text for Beds & Baths */}
        {(unit.bedrooms > 0 || unit.bathrooms > 0) && (
            <div className="flex items-center text-gray-500 text-xs font-medium">
                {unit.bedrooms > 0 && (
                    <span>{unit.bedrooms} {unit.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
                )}
                
                {unit.bedrooms > 0 && unit.bathrooms > 0 && (
                    <span className="mx-2 text-gray-300">•</span>
                )}
                
                {unit.bathrooms > 0 && (
                    <span>{unit.bathrooms} {unit.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
                )}
            </div>
        )}
    </div>
</td>
                                                {/* 4. Financials (MVP Prep) */}
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-semibold text-gray-900">₦0.00</p>
                                                    <p className="text-xs text-gray-400 mt-0.5">Annual Rent</p>
                                                </td>

                                                {/* 5. Status Pill */}
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getStatusPillStyles(unit.status?.name)}`}>
                                                        {unit.status?.name ?? '—'}
                                                    </span>
                                                </td>

                                                {/* 6. Actions */}
                                                {/* 6. Actions */}
                                            <td className="px-6 py-4 text-right relative">
                                                <button 
                                                    onClick={() => setActiveDropdown(activeDropdown === unit.id ? null : unit.id)}
                                                    className="text-gray-400 hover:text-gray-900 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                                                >
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>

                                                {/* The Dropdown Menu */}
                                                {activeDropdown === unit.id && (
                                                    <>
                                                        {/* Invisible overlay to catch clicks outside the menu and close it */}
                                                        <div 
                                                            className="fixed inset-0 z-10" 
                                                            onClick={() => setActiveDropdown(null)}
                                                        ></div>
                                                        
                                                        {/* The actual menu */}
                                                        <div className="absolute right-8 top-10 z-20 w-36 bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] border border-gray-100 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                                                            <button onClick={() => openEditDrawer(unit)}  className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
                                                                <Edit   className="w-4 h-4 text-gray-400" />
                                                                Edit
                                                            </button>
                                                            <button className="w-full text-left px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition-colors">
                                                                <Trash2 className="w-4 h-4 text-rose-400" />
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                            </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {/* Pagination remains exactly the same */}
                                {units.links && units.links.length > 3 && (
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-100 bg-gray-50/30">
                                        <p className="text-sm text-gray-500">
                                            Showing <span className="font-semibold text-gray-700">{units.from ?? 0}</span> to <span className="font-semibold text-gray-700">{units.to ?? 0}</span> of <span className="font-semibold text-gray-700">{units.total}</span> units
                                        </p>
                                        <div className="flex items-center gap-1">
                                            {units.links.map((link, i) => {
                                                if (link.url === null) {
                                                    return <span key={i} className="px-3 py-1.5 text-sm text-gray-300 select-none" dangerouslySetInnerHTML={{ __html: link.label }} />;
                                                }
                                                return (
                                                    <Link key={i} href={link.url} preserveScroll preserveState className={`px-3 py-1.5 text-sm rounded-lg transition-colors font-medium ${link.active ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </main>
            </div>
            {/* Drawer layout code stays exactly the same down here... */}
           {/* ────────────────────────────────────────────── */}
            {/* SLIDE-OVER DRAWER BACKDROP                    */}
            {/* ────────────────────────────────────────────── */}
            {isDrawerOpen && (
                <div
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setIsDrawerOpen(false)}
                />
            )}

            {/* ────────────────────────────────────────────── */}
            {/* SLIDE-OVER DRAWER PANEL                       */}
            {/* ────────────────────────────────────────────── */}
            <div
                className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
                    isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* Drawer Header */}
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50 shrink-0">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">{editingUnit ? 'Edit Unit' : 'Add New Unit'}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                           {editingUnit ? 'Update this property details.' : ' Register a new property to your portfolio.' }
                        </p>
                    </div>
                    <button
                        onClick={() => setIsDrawerOpen(false)}
                        className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-200 rounded-xl transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Drawer Body — Unit Creation Form */}
                <div className="flex-1 overflow-y-auto p-6">
                    <form id="createUnitForm" onSubmit={handleSubmit} className="space-y-6 text-left">
                        
                        {/* 1. Location Hierarchy */}
                        <div className="space-y-4">
                            {/* Header & Toggle Button */}
                            <div className="flex items-center justify-between">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Location Details</h3>
                                <button
                                    type="button"
                                    onClick={() => setData('is_new_location', !data.is_new_location)}
                                    className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
                                >
                                    {data.is_new_location ? 'Select Existing Location' : '+ Add New Location'}
                                </button>
                            </div>
                            
                            {/* Conditional Rendering: New vs Existing */}
                            {data.is_new_location ? (
                                <>
                                    {/* New Estate Text Input */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            New Estate Name <span className="text-rose-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.new_estate_name}
                                            onChange={(e) => setData('new_estate_name', e.target.value)}
                                            placeholder="e.g. Bluewood Estate"
                                            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                        />
                                        {errors.new_estate_name && <p className="text-rose-500 text-xs mt-1.5">{errors.new_estate_name}</p>}
                                    </div>

                                    {/* New Block Text Input */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            New Block / Building Name <span className="text-rose-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.new_block_name}
                                            onChange={(e) => setData('new_block_name', e.target.value)}
                                            placeholder="e.g. Main Tower"
                                            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                        />
                                        {errors.new_block_name && <p className="text-rose-500 text-xs mt-1.5">{errors.new_block_name}</p>}
                                    </div>
                                   
                                   {/* New Estate Address */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            Address <span className="text-rose-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.new_estate_address}
                                            onChange={(e) => setData('new_estate_address', e.target.value)}
                                            placeholder="e.g. No 43, Phase 2"
                                            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                        />
                                        {errors.new_estate_address && <p className="text-rose-500 text-xs mt-1.5">{errors.new_estate_address}</p>}
                                    </div>

                                    {/* State & City Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                State <span className="text-rose-500">*</span>
                                            </label>
                                            <select
                                                value={data.new_estate_state_id}
                                                onChange={(e) => setData('new_estate_state_id', e.target.value)}
                                                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all"
                                            >
                                                <option value="">Select State...</option>
                                                {states?.map((s) => (
                                                    <option key={s.id} value={s.id}>{s.name}</option>
                                                ))}
                                            </select>
                                            {errors.new_estate_state_id && <p className="text-rose-500 text-xs mt-1.5">{errors.new_estate_state_id}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                City / Area <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={data.new_estate_city}
                                                onChange={(e) => setData('new_estate_city', e.target.value)}
                                                placeholder="e.g. Lekki"
                                                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                            />
                                            {errors.new_estate_city && <p className="text-rose-500 text-xs mt-1.5">{errors.new_estate_city}</p>}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* Existing Estate Select */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            Estate <span className="text-rose-500">*</span>
                                        </label>
                                        <select
                                            value={data.estate_id}
                                            onChange={(e) => setData('estate_id', e.target.value)}
                                            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all"
                                        >
                                            <option value="">Select Estate...</option>
                                            {workspace?.available_estates?.map((e) => (
                                                <option key={e.id} value={e.id}>{e.name}</option>
                                            ))}
                                        </select>
                                        {errors.estate_id && <p className="text-rose-500 text-xs mt-1.5">{errors.estate_id}</p>}
                                    </div>

                                    {/* Existing Block Select */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            Block / Building <span className="text-rose-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={data.block_id}
                                                disabled={!data.estate_id || loadingBlocks}
                                                onChange={(e) => setData('block_id', e.target.value)}
                                                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white disabled:bg-gray-100 disabled:opacity-60 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all appearance-none"
                                            >
                                                <option value="">
                                                    {loadingBlocks ? 'Loading blocks...' : data.estate_id ? 'Select Block...' : 'Choose an estate first'}
                                                </option>
                                                {filteredBlocks.map((b) => (
                                                    <option key={b.id} value={b.id}>{b.name}</option>
                                                ))}
                                            </select>
                                            {loadingBlocks && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 animate-spin" />}
                                        </div>
                                        {errors.block_id && <p className="text-rose-500 text-xs mt-1.5">{errors.block_id}</p>}
                                    </div>
                                </>
                            )}
                        </div>

                        <hr className="border-gray-100" />

                        {/* 2. Unit Specifics */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Unit Specifications</h3>
                            
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Unit Title / Door Number <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="e.g. Flat 4B or Suite 101"
                                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all placeholder:text-gray-400"
                                />
                                {errors.title && <p className="text-rose-500 text-xs mt-1.5">{errors.title}</p>}
                            </div>

                            {/* Unit Type & Status Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Unit Type <span className="text-rose-500">*</span>
                                    </label>
                                    <select
                                        value={data.unit_type_id}
                                        onChange={(e) => setData('unit_type_id', e.target.value)}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all"
                                    >
                                        <option value="">Select Type...</option>
                                        {unitTypes.map((t) => (
                                            <option key={t.id} value={t.id}>{t.name}</option>
                                        ))}
                                    </select>
                                    {errors.unit_type_id && <p className="text-rose-500 text-xs mt-1.5">{errors.unit_type_id}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Status <span className="text-rose-500">*</span>
                                    </label>
                                    <select
                                        value={data.unit_status_id}
                                        onChange={(e) => setData('unit_status_id', e.target.value)}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all"
                                    >
                                        <option value="">Select Status...</option>
                                        {unitStatuses.map((s) => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                    {errors.unit_status_id && <p className="text-rose-500 text-xs mt-1.5">{errors.unit_status_id}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bedrooms</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={data.bedrooms}
                                        onChange={(e) => setData('bedrooms', e.target.value)}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all"
                                    />
                                    {errors.bedrooms && <p className="text-rose-500 text-xs mt-1.5">{errors.bedrooms}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bathrooms</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={data.bathrooms}
                                        onChange={(e) => setData('bathrooms', e.target.value)}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all"
                                    />
                                    {errors.bathrooms && <p className="text-rose-500 text-xs mt-1.5">{errors.bathrooms}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Hidden submit button triggered by the footer */}
                        <button type="submit" className="hidden" disabled={processing} />
                    </form>
                </div>

                {/* Drawer Footer — Action Buttons (Pinned to bottom) */}
                <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex items-center justify-end gap-3 shrink-0">
                    <button
                        type="button"
                        onClick={() => setIsDrawerOpen(false)}
                        className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="createUnitForm"
                        disabled={processing}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-sm font-semibold transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {processing ? (
                            <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                        ) : (
                            <><Plus className="w-4 h-4" />{editingUnit ? 'Update Unit' : 'Save Unit'}</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}