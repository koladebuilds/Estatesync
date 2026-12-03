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
        <div className="min-h-screen bg-canvas text-ink font-sans antialiased selection:bg-brass/20 selection:text-ink">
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
