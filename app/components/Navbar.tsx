'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBell, FaUserCircle } from 'react-icons/fa';

const Navbar: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <Link href="/">
              <div className="relative h-10 w-32 cursor-pointer">
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  fill
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center justify-center flex-1 px-4">
            <div className="flex space-x-8">
              <Link 
                href="/find-jobs" 
                className={`poppins-medium px-3 py-2 rounded-md ${
                  pathname === '/find-jobs' 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Find Jobs
              </Link>
              <Link 
                href="/mock-interview" 
                className={`poppins-medium px-3 py-2 rounded-md ${
                  pathname === '/mock-interview' 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Interview Prep
              </Link>
              <Link 
                href="/leaderboard" 
                className={`poppins-medium px-3 py-2 rounded-md ${
                  pathname === '/leaderboard' 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Leaderboard
              </Link>
            </div>
          </div>

          {/* Dashboard link and icons on the right */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/dashboard" 
              className={`poppins-medium px-3 py-2 rounded-md ${
                pathname === '/dashboard' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Dashboard
            </Link>
            <button className="text-gray-600 hover:text-blue-600 focus:outline-none">
              <FaBell className="h-6 w-6" />
            </button>
            <button className="text-gray-600 hover:text-blue-600 focus:outline-none">
              <FaUserCircle className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile menu button and dropdown (hidden on desktop) */}
        <div className="md:hidden mt-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/find-jobs" 
              className={`poppins-medium px-3 py-2 rounded-md ${
                pathname === '/find-jobs' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Find Jobs
            </Link>
            <Link 
              href="/mock-interview" 
              className={`poppins-medium px-3 py-2 rounded-md ${
                pathname === '/mock-interview' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Interview prep
            </Link>
            <Link 
              href="/leaderboard" 
              className={`poppins-medium px-3 py-2 rounded-md ${
                pathname === '/leaderboard' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Leaderboard
            </Link>
            <Link 
              href="/dashboard" 
              className={`poppins-medium px-3 py-2 rounded-md ${
                pathname === '/dashboard' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
