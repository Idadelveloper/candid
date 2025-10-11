import React from 'react';
import Image from 'next/image';

function CandidateLogin() {
    return (
        <div className="flex h-screen">
            <div className="w-1/2 relative">
                <Image 
                    src="/images/login.png" 
                    alt="Login background" 
                    fill 
                    style={{ objectFit: 'cover' }}
                    priority
                />
            </div>

            <div className="w-1/2 flex flex-col items-center justify-center p-10">
                {/* Logo */}
                <div className="mb-8">
                    <Image 
                        src="/images/logo.png" 
                        alt="Company Logo" 
                        width={150} 
                        height={50} 
                        priority
                    />
                </div>

                {/* Title */}
                <h1 className="poppins-semibold text-3xl mb-8">Candidate Login</h1>

                {/* Form */}
                <form className="w-full max-w-md">
                    <div className="mb-4">
                        <label htmlFor="email" className="block poppins-medium mb-2">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            className="w-full p-3 border border-gray-300 rounded-md" 
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="password" className="block poppins-medium mb-2">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            className="w-full p-3 border border-gray-300 rounded-md" 
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-blue-600 text-white poppins-medium py-3 rounded-md hover:bg-blue-700 transition-colors"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CandidateLogin;
