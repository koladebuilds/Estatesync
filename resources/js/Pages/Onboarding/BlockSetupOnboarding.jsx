import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Building, ArrowRight, Home } from 'lucide-react';

export default function BlockSetupOnboarding({ activeEstate }) {
    // We already know the estate, so we just need a block name
    const { data, setData, post, processing, errors } = useForm({
        estate_id: activeEstate.id,
        name: '', 
    });

    const submit = (e) => {
        e.preventDefault();
        // Post to your future BlockController
        post('/blocks', {
            preserveScroll: true,
        });
    };

    return (
        <div className="min-h-screen bg-white flex">
            <Head title="Configure Property" />

            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-[48rem] lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-md">
                    
                    {/* Progress Indicator */}
                    <div className="flex items-center gap-2 mb-12">
                        <div className="w-8 h-2 rounded-full bg-emerald-500"></div>
                        <div className="w-8 h-2 rounded-full bg-gray-900"></div>
                        <div className="w-8 h-2 rounded-full bg-gray-200"></div>
                    </div>

                    <div>
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-8 shadow-sm">
                            <Building className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                            Configure {activeEstate.name}
                        </h2>
                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                            Every estate needs at least one physical structure. Let's add your first Block or Building. You can add more later.
                        </p>
                    </div>

                    <div className="mt-10">
                        <form onSubmit={submit} className="space-y-6">
                            
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Block / Building Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="e.g., Block A, Main Tower, or Duplex 1"
                                    className="block w-full rounded-xl border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-900 sm:text-sm sm:leading-6 transition-shadow"
                                />
                                {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`flex w-full justify-center items-center gap-2 rounded-xl bg-gray-900 px-3 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-black transition-all ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {processing ? 'Saving...' : 'Save Block & Continue'}
                                    {!processing && <ArrowRight className="w-4 h-4" />}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Right panel branding... */}
            <div className="hidden lg:flex lg:flex-1 bg-gray-50 border-l border-gray-200/60 p-12 lg:flex-col lg:justify-center lg:items-center relative overflow-hidden">
                <div className="max-w-md relative z-10 text-center">
                    <Home className="w-24 h-24 text-gray-300 mx-auto mb-6" strokeWidth={1} />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">The EstateSync Hierarchy</h3>
                    <p className="text-gray-500 text-sm">Estates contain Blocks. Blocks contain Units. This structure ensures accurate reporting and facility management.</p>
                </div>
            </div>
        </div>
    );
}