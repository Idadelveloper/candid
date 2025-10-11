import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaBell, FaUserCircle } from 'react-icons/fa';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo on the left */}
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

          {/* Navigation links in the middle */}
          <div className="hidden md:flex items-center justify-center flex-1 px-4">
            <div className="flex space-x-8">
              <Link href="/mock-interview" className="poppins-medium text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md">
                Mock Interview
              </Link>
              <Link href="/leaderboard" className="poppins-medium text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md">
                Leaderboard
              </Link>
            </div>
          </div>

          {/* Icons on the right */}
          <div className="flex items-center space-x-4">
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
          <div className="flex justify-center space-x-8">
            <Link href="/mock-interview" className="poppins-medium text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md">
              Mock Interview
            </Link>
            <Link href="/leaderboard" className="poppins-medium text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md">
              Leaderboard
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
