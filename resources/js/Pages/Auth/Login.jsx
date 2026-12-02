import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import AuthHeader from '@/Components/Auth/AuthHeader';
import AuthBranding from '@/Components/Auth/AuthBranding';
import LoginForm from '@/Components/Auth/LoginForm';
import Footer from '@/Components/Landing/Footer';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-white flex flex-col justify-between">
            <Head title="Log in" />
            
            {/* Header set to login mode */}
            <AuthHeader mode="login" />

            {/* Layout Wrapper Grid */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
                
                {/* Reused Left Branding Column */}
                <div className="hidden lg:block bg-[#fcfcfc] border-r border-gray-100">
                    <AuthBranding mode="login" />
                </div>

                {/* Right Interactive Input Column */}
                <div className="flex justify-center px-6">
                    <LoginForm 
                        data={data}
                        setData={setData}
                        submit={submit}
                        errors={errors}
                        processing={processing}
                    />
                </div>
            </div>

              <Footer/>
        </div>
    );
}