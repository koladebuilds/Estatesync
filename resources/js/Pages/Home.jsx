import React from 'react';
import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Landing/NavBar';
import Hero from '@/Components/Landing/Hero';
import Features from '@/Components/Landing/Features';
import Overview from '@/Components/Landing/Overview';
import HowItWorks from '@/Components/Landing/HowItWorks';
import Pricing from '@/Components/Landing/Pricing';
import Cta from '@/Components/Landing/Cta';
import Footer from '@/Components/Landing/Footer';

export default function Home() {
    return (
        <div className="min-h-screen bg-[#FAFBFD] text-slate-950 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-950">
            <Head title="EstateSync — Estate & Property Management for Nigeria" />
            <Navbar />
            <main>
                <Hero />
                <Features />
                <Overview />
                <HowItWorks />
                <Pricing />
                <Cta />
            </main>
            <Footer />
        </div>
    );
}
