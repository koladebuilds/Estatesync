
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Auth/AuthHeader'; 
import AuthBranding from '@/Components/Auth/AuthBranding';
import RegisterForm from '@/Components/Auth/RegisterForm'; 
import Footer from '@/Components/Landing/Footer';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        password_confirmation: '',
        account_type: 'individual',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col">
            <Head title="Create your account - EstateSync" />

            <AuthHeader />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
                
                <div className="hidden lg:block bg-slate-50 border-r border-slate-200">
                    <AuthBranding />
                </div>

                <div className="w-full flex items-center justify-center p-6 sm:p-12">
                    <div className="w-full max-w-md">
                        <RegisterForm 
                            data={data}
                            setData={setData}
                            submit={submit}
                            errors={errors}
                            processing={processing}
                        />
                    </div>
                </div>
                
            </div>

            <Footer/>
        </div>
    );
}
