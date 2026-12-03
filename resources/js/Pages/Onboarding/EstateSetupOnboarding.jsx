import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Building2, MapPin, ArrowRight, ShieldCheck, Zap, Users } from 'lucide-react';

export default function EstateSetupOnboarding() {
    const { auth, lookups } = usePage().props;
    const user = auth.user;

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        // address: '',
        city: '',
        state_id: '',
    });

    const submit = (e) => {
        e.preventDefault();
        // Posts to the EstateController@store method we built
        post('/estates', {
            preserveScroll: true,
        });
    };

    return (
        <div className="min-h-screen bg-white flex">
            <Head title="Setup Your Workspace" />

            {/* LEFT PANEL: The Form */}
            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-[48rem] lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-md">
                    
                    {/* Header */}
                    <div>
                        <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-white mb-8 shadow-sm">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                            Welcome to EstateSync, {user?.first_name}.
                        </h2>
                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                            Let’s get your workspace set up. Create your overarching Estate to begin managing blocks, units, and tenants.
                        </p>
                    </div>

                    {/* Form */}
                    <div className="mt-10">
                        <form onSubmit={submit} className="space-y-6">
                            
                            {/* Estate Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Estate Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="e.g., Lekki Gardens Phase 2"
                                    className="block w-full rounded-xl border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-900 sm:text-sm sm:leading-6 transition-shadow"
                                />
                                {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
                            </div>

                            {/* Address */}
                            {/* <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    Street Address
                                </label>
                                <textarea
                                    rows={2}
                                    value={data.address}
                                    onChange={e => setData('address', e.target.value)}
                                    placeholder="Enter the full physical address"
                                    className="block w-full rounded-xl border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-900 sm:text-sm sm:leading-6 transition-shadow resize-none"
                                />
                                {errors.address && <p className="mt-2 text-sm text-rose-500">{errors.address}</p>}
                            </div> */}

                            {/* City & State Row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">City</label>
                                    <input
                                        type="text"
                                        value={data.city}
                                        onChange={e => setData('city', e.target.value)}
                                        placeholder="e.g., Lekki"
                                        className="block w-full rounded-xl border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-900 sm:text-sm sm:leading-6 transition-shadow"
                                    />
                                    {errors.city && <p className="mt-2 text-sm text-rose-500">{errors.city}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">State</label>
                                    <select
                                        value={data.state_id}
                                        onChange={e => setData('state_id', e.target.value)}
                                        className="block w-full rounded-xl border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-gray-900 sm:text-sm sm:leading-6 transition-shadow"
                                    >
                                        <option value="">Select State...</option>
                                        {(lookups?.states ?? []).map((state) => (
                                            <option key={state.id} value={state.id}>
                                                {state.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.state_id && <p className="mt-2 text-sm text-rose-500">{errors.state_id}</p>}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`flex w-full justify-center items-center gap-2 rounded-xl bg-gray-900 px-3 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 transition-all ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {processing ? 'Creating Workspace...' : 'Create Workspace'}
                                    {!processing && <ArrowRight className="w-4 h-4" />}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL: Visual/Branding (Hidden on mobile) */}
            <div className="hidden lg:flex lg:flex-1 bg-gray-50 border-l border-gray-200/60 p-12 lg:flex-col lg:justify-center lg:items-center relative overflow-hidden">
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                
                <div className="max-w-md relative z-10">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8">What happens next?</h3>
                    
                    <ul className="space-y-8">
                        <li className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                                <Building2 className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Configure your property</h4>
                                <p className="mt-1 text-sm text-gray-500">Add physical blocks and lettable units to your new estate hierarchy.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                                <Users className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Invite your team</h4>
                                <p className="mt-1 text-sm text-gray-500">Bring in your property managers and assign them specific roles.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shadow-sm">
                                <Zap className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Go live instantly</h4>
                                <p className="mt-1 text-sm text-gray-500">Your dashboard will unlock, ready to process data and generate reports.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            
        </div>
    );
}