import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-gray-200 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <Link href="/">
              <div className="relative h-10 w-32 cursor-pointer mb-4">
                <Image
                  src="/images/logo.png"
                  alt="Candid Logo"
                  fill
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>
            <p className="poppins-regular text-gray-600 mb-4">
              Helping candidates find their dream jobs and recruiters find the perfect talent.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400">
                <FaTwitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-600">
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700">
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900">
                <FaGithub className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="poppins-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/dashboard" className="poppins-regular text-gray-600 hover:text-blue-600">Dashboard</Link>
              </li>
              <li>
                <Link href="/mock-interview" className="poppins-regular text-gray-600 hover:text-blue-600">Mock Interview</Link>
              </li>
              <li>
                <Link href="/leaderboard" className="poppins-regular text-gray-600 hover:text-blue-600">Leaderboard</Link>
              </li>
              <li>
                <Link href="/jobs" className="poppins-regular text-gray-600 hover:text-blue-600">Browse Jobs</Link>
              </li>
              <li>
                <Link href="/resources" className="poppins-regular text-gray-600 hover:text-blue-600">Resources</Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="poppins-semibold text-gray-800 mb-4">For Users</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/candidate-login" className="poppins-regular text-gray-600 hover:text-blue-600">Candidate Login</Link>
              </li>
              <li>
                <Link href="/recruiter-login" className="poppins-regular text-gray-600 hover:text-blue-600">Recruiter Login</Link>
              </li>
              <li>
                <Link href="/signup" className="poppins-regular text-gray-600 hover:text-blue-600">Create Account</Link>
              </li>
              <li>
                <Link href="/pricing" className="poppins-regular text-gray-600 hover:text-blue-600">Pricing</Link>
              </li>
              <li>
                <Link href="/faq" className="poppins-regular text-gray-600 hover:text-blue-600">FAQ</Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="poppins-semibold text-gray-800 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="h-5 w-5 text-blue-600 mt-0.5 mr-2" />
                <span className="poppins-regular text-gray-600">
                  32-37 Cowper St<br />
                  London EC2A 4AW, UK
                </span>
              </li>
              <li className="flex items-center">
                <FaPhone className="h-5 w-5 text-blue-600 mr-2" />
                <span className="poppins-regular text-gray-600">+44000000000</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="h-5 w-5 text-blue-600 mr-2" />
                <span className="poppins-regular text-gray-600">support@candid.ai</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="max-w-md mx-auto">
            <h3 className="poppins-semibold text-gray-800 text-center mb-4">Subscribe to Our Newsletter</h3>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                className="bg-blue-600 text-white poppins-medium px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6">
          <p className="poppins-regular text-gray-600 text-center text-sm">
            © {currentYear} Candid. All rights reserved.
          </p>
          <div className="flex justify-center space-x-4 mt-2">
            <Link href="/privacy" className="poppins-regular text-gray-600 hover:text-blue-600 text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="poppins-regular text-gray-600 hover:text-blue-600 text-sm">
              Terms of Service
            </Link>
            <Link href="/cookies" className="poppins-regular text-gray-600 hover:text-blue-600 text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;