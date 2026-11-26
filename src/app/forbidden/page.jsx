'use client';

import React from 'react';
import { Button } from '@heroui/react';
import { useRouter } from 'next/navigation';

const Forbidden = () => {
    const router = useRouter();

    return (
        <div className="w-full min-h-screen bg-[#121212] flex flex-col items-center justify-center p-6 text-zinc-100 select-none">
            {/* Soft Ambient Background Glow */}
            <div className="absolute w-[300px] h-[300px] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="text-center max-w-md z-10 flex flex-col items-center">
                {/* Animated Warning Padlock Icon */}
                <div className="relative mb-6 animate-pulse">
                    <div className="w-24 h-24 rounded-full border-4 border-rose-500/30 flex items-center justify-center bg-rose-950/20 text-rose-500">
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            strokeWidth={2} 
                            stroke="currentColor" 
                            className="w-12 h-12"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                    </div>
                    {/* Small Cross Badge */}
                    <span className="absolute -bottom-1 -right-1 bg-rose-600 text-white rounded-full p-1 border-2 border-[#121212]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </span>
                </div>

                {/* Main Error Headers */}
                <h1 className="text-8xl font-black text-rose-600 tracking-widest drop-shadow-[0_0_15px_rgba(225,29,72,0.3)]">
                    403
                </h1>
                
                <h2 className="text-2xl font-bold mt-4 text-zinc-100 uppercase tracking-wide">
                    Access Forbidden
                </h2>
                
                <p className="text-zinc-400 mt-2 text-sm leading-relaxed max-w-sm">
                    You do not have the required permissions or roles to view this page. Please contact your system administrator or return to the homepage.
                </p>

                {/* Navigation Action Buttons */}
                <div className="flex items-center gap-4 mt-8 w-full justify-center">
                    <Button 
                        size="md"
                        variant="bordered"
                        onClick={() => router.back()}
                        className="text-zinc-300 border-zinc-700 hover:bg-zinc-800/50 font-medium px-6 rounded-lg transition-all"
                    >
                        Go Back
                    </Button>
                    
                    <Button 
                        size="md"
                        onClick={() => router.push('/')}
                        className="bg-rose-600 hover:bg-rose-500 text-white font-medium px-6 rounded-lg shadow-lg shadow-rose-950/40 transition-all"
                    >
                        Return Home
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Forbidden;