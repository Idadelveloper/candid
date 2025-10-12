"use client";
import React from 'react';
import Image from 'next/image';
import Footer from '../components/Footer';
import {useRouter} from "next/navigation";

function CandidateLogin() {
    const router = useRouter();
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <div className="flex flex-grow">
                <div className="w-1/2 relative">
                    <Image 
                        src="/images/login.png" 
                        alt="Login background" 
                        fill 
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>

                <div className="w-1/2 flex flex-col items-center justify-center p-10 bg-white relative">
                    <div className="absolute top-4 right-4">
                        <a href="/recruiter-login" className="text-blue-600 text-sm poppins-regular hover:underline">
                            Not a candidate? Login as Recruiter
                        </a>
                    </div>

                    {/* Logo */}
                    <div className="mb-8">
                        <Image 
                            src="/images/logo.png" 
                            alt="Company Logo" 
                            width={200} 
                            height={67} 
                            priority
                        />
                    </div>

                    <h1 className="poppins-semibold text-3xl mb-8">Candidate Login</h1>

                    <form className="w-full max-w-md">
                        <div className="mb-4">
                            <label htmlFor="email" className="block poppins-medium mb-2">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                className="w-full p-3 border border-gray-300 rounded-md" 
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <label htmlFor="password" className="poppins-medium">Password</label>
                                <a href="/forgot-password" className="text-blue-600 text-sm poppins-regular hover:underline">Forgot password?</a>
                            </div>
                            <input 
                                type="password" 
                                id="password" 
                                className="w-full p-3 border border-gray-300 rounded-md" 
                                placeholder="Enter your password"
                            />
                        </div>

                        <button 

                            className="w-full bg-blue-600 text-white poppins-medium py-3 rounded-md hover:bg-blue-700 transition-colors"
                            onClick={(e) => {
                                e.preventDefault(); // stop the form from reloading
                                router.push("/dashboard");
                            }}
                        >
                            Login
                        </button>

                        <div className="mt-4 text-center">
                            <p className="poppins-regular text-gray-600">
                                Don&#39;t have an account? <a href="/signup" className="text-blue-600 hover:underline">Create account</a>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default CandidateLogin;
