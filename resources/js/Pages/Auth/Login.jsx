import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Auth/AuthHeader';
import AuthBranding from '@/Components/Auth/AuthBranding';
import LoginForm from '@/Components/Auth/LoginForm';

export default function Login({ status, canResetPassword = true, errors: pageErrors = {} }) {
    const { data, setData, post, processing, errors: formErrors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const errors = { ...pageErrors, ...formErrors };

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-canvas text-ink grid grid-cols-1 lg:grid-cols-12 selection:bg-brass/20 selection:text-ink">
            <Head title="Sign in — EstateSync" />

            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-0 lg:h-screen">
                <AuthBranding mode="login" />
            </div>

            <div className="lg:col-span-7 bg-canvas text-ink min-h-screen flex flex-col justify-between px-6 py-6 sm:px-10">
                <AuthHeader mode="login" />

                <main className="my-auto py-10 w-full max-w-md mx-auto">
                    <LoginForm
                        data={data}
                        setData={setData}
                        submit={submit}
                        errors={errors}
                        processing={processing}
                        status={status}
                        canResetPassword={canResetPassword}
                    />
                </main>

                <footer className="text-center text-xs text-ink-muted">
                    &copy; {new Date().getFullYear()} EstateSync · Built for Nigerian Estates
                </footer>
            </div>
        </div>
    );
}
