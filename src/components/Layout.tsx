import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col">
            {/* Background Bubbles (Fixed) */}
            <div className="fixed top-1/4 left-1/4 w-8 h-8 rounded-full bg-white/20 animate-bubble" style={{ animationDelay: '0s' }}></div>
            <div className="fixed top-3/4 left-1/3 w-12 h-12 rounded-full bg-white/20 animate-bubble" style={{ animationDelay: '1s' }}></div>
            <div className="fixed top-1/2 right-1/4 w-6 h-6 rounded-full bg-white/20 animate-bubble" style={{ animationDelay: '2s' }}></div>
            <div className="fixed top-2/3 right-1/3 w-10 h-10 rounded-full bg-white/20 animate-bubble" style={{ animationDelay: '0.5s' }}></div>

            <Navbar />

            <main className="relative z-10 pt-20 flex-grow">
                {children}
            </main>

            <Footer />
        </div>
    );
}
