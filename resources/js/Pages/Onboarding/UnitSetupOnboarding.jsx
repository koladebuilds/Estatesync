import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { DoorOpen, ArrowRight, Home } from 'lucide-react';
import { getInputClasses } from '@/utils/formStyles'; // Import the new utility

export default function UnitSetupOnboarding({ activeEstate }) {
    const { lookups } = usePage().props;
    const firstBlock = activeEstate.blocks[0];

    const { data, setData, post, processing, errors } = useForm({
        estate_id: activeEstate.id,
        block_id: firstBlock ? firstBlock.id : '',
        unit_type_id: '', 
        title: '', 
        bedrooms: '',
        bathrooms: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/units', { preserveScroll: true });
    };

    return (
        <div className="min-h-screen bg-white flex">
            <Head title="Add First Unit" />

            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-[48rem] lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-md">
                    
                    <div className="flex items-center gap-2 mb-12">
                        <div className="w-8 h-2 rounded-full bg-emerald-500"></div>
                        <div className="w-8 h-2 rounded-full bg-emerald-500"></div>
                        <div className="w-8 h-2 rounded-full bg-gray-900"></div>
                    </div>

                    <div>
                        <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mb-8 shadow-sm">
                            <DoorOpen className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                            Add a Unit to {firstBlock?.name}
                        </h2>
                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                            The final step. Add your first lettable unit inside your new block.
                        </p>
                    </div>

                    <div className="mt-10">
                        <form onSubmit={submit} className="space-y-6">
                            
                            {/* Disabled Block Input */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">Target Block</label>
                                <input
                                    type="text"
                                    disabled
                                    value={firstBlock?.name || ''}
                                    className="block w-full rounded-xl border-0 py-3 px-4 text-gray-500 bg-gray-50 shadow-sm ring-1 ring-inset ring-gray-200 sm:text-sm sm:leading-6 cursor-not-allowed"
                                />
                            </div>

                            {/* Dropdown with Utility Class */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">Unit Type</label>
                                <select
                                    value={data.unit_type_id}
                                    onChange={e => setData('unit_type_id', e.target.value)}
                                    className={getInputClasses(errors.unit_type_id)}
                                >
                                    <option value="">Select a category...</option>
                                    {(lookups?.unit_types ?? []).map((type) => (
                                        <option key={type.id} value={type.id}>
                                            {type.name} 
                                        </option>
                                    ))}
                                </select>
                                {errors.unit_type_id && <p className="mt-2 text-sm text-rose-500">{errors.unit_type_id}</p>}
                            </div>

                            {/* Text Input with Utility Class */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">Unit Number / Name</label>
                                <input
                                    type="text"
                                    autoFocus 
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="e.g., Flat 101, Shop B, or Suite 4"
                                    className={getInputClasses(errors.title)}
                                />
                                {errors.title && <p className="mt-2 text-sm text-rose-500">{errors.title}</p>}
                            </div>

                             {/* Added Bedrooms Field */}
                             <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">Number of Bedrooms</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={data.bedrooms}
                                    onChange={e => setData('bedrooms', e.target.value)}
                                    placeholder="0 for shops/offices"
                                    className={getInputClasses(errors.bedrooms)}
                                />
                                {errors.bedrooms && <p className="mt-2 text-sm text-rose-500">{errors.bedrooms}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">Number of Bathrooms</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={data.bathrooms}
                                    onChange={e => setData('bathrooms', e.target.value)}
                                    placeholder="0 for shops/offices"
                                    className={getInputClasses(errors.bathrooms)}
                                />
                                {errors.bathrooms && <p className="mt-2 text-sm text-rose-500">{errors.bathrooms}</p>}
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`flex w-full justify-center items-center gap-2 rounded-xl bg-gray-900 px-3 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-black transition-all ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {processing ? 'Saving...' : 'Finish Setup & Go to Dashboard'}
                                    {!processing && <ArrowRight className="w-4 h-4" />}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex lg:flex-1 bg-gray-50 border-l border-gray-200/60 p-12 lg:flex-col lg:justify-center lg:items-center relative overflow-hidden">
                <div className="max-w-md relative z-10 text-center">
                    <Home className="w-24 h-24 text-gray-300 mx-auto mb-6" strokeWidth={1} />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">You are almost done!</h3>
                    <p className="text-gray-500 text-sm">Once this unit is created, your dashboard will fully unlock and you can begin adding tenants, recording payments, and tracking maintenance.</p>
                </div>
            </div>
        </div>
    );
}