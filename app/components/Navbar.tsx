'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FaBell, FaUserCircle, FaCircle } from 'react-icons/fa';

// Define notification type
interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'application' | 'friend' | 'job' | 'leaderboard' | 'rejection';
  link?: string;
}

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const bellIconRef = useRef<HTMLButtonElement>(null);

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current && 
        !notificationRef.current.contains(event.target as Node) &&
        bellIconRef.current &&
        !bellIconRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Mock notifications data
  const notifications: Notification[] = [
    {
      id: 1,
      title: "Application Update",
      message: "Update on your Application for Product Designer",
      time: "2 hours ago",
      read: false,
      type: "application",
      link: "/talent-pool"
    },
    {
      id: 2,
      title: "Friend Activity",
      message: "Sarah just applied for her first role!",
      time: "1 day ago",
      read: false,
      type: "friend"
    },
    {
      id: 3,
      title: "Job Recommendation",
      message: "New Frontend Developer role that matches your skills",
      time: "3 days ago",
      read: true,
      type: "job",
      link: "/find-jobs"
    },
    {
      id: 4,
      title: "Leaderboard Update",
      message: "You've moved up to rank #15 on the leaderboard!",
      time: "1 week ago",
      read: true,
      type: "leaderboard",
      link: "/leaderboard"
    },
    {
      id: 5,
      title: "Application Status",
      message: "Your application for Software Engineer has been rejected",
      time: "2 weeks ago",
      read: true,
      type: "rejection",
      link: "/talent-pool"
    }
  ];

  const unreadCount = notifications.filter(notification => !notification.read).length;

  const handleNotificationClick = (notification: Notification) => {
    if (notification.link) {
      router.push(notification.link);
    }
    setShowNotifications(false);
  };

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <Link href="/">
              <div className="relative h-12 w-40 cursor-pointer">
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
                    ? 'text-[#1A71AE] bg-blue-50' 
                    : 'text-[#105474] hover:text-[#1A71AE]'
                }`}
              >
                Find Jobs
              </Link>
              <Link 
                href="/interview-prep" 
                className={`poppins-medium px-3 py-2 rounded-md ${
                  pathname === '/interview-prep'
                    ? 'text-[#1A71AE] bg-blue-50' 
                    : 'text-gray-700 hover:text-[#1A71AE]'

                }`}
              >
                Interview Prep
              </Link>
              <Link 
                href="/leaderboard" 
                className={`poppins-medium px-3 py-2 rounded-md ${
                  pathname === '/leaderboard' 
                    ? 'text-[#1A71AE] bg-blue-50' 
                    : 'text-[#105474]  hover:text-[#1A71AE]'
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
                  ? 'text-[#1A71AE]  bg-blue-50' 
                  : 'text-[#105474] hover:text-[#1A71AE] '
              }`}
            >
              Dashboard
            </Link>
            <div className="relative">
              <button 
                ref={bellIconRef}
                className="text-gray-600 hover:text-[#1A71AE] focus:outline-none relative"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <FaBell className="h-6 w-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popup */}
              {showNotifications && (
                <div 
                  ref={notificationRef}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 overflow-hidden">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                      <h3 className="poppins-semibold text-lg text-gray-800">Notifications</h3>
                      {unreadCount > 0 && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <div 
                          key={notification.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                            !notification.read ? 'bg-blue-50' : ''
                          }`}
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <div className="flex items-start">
                            {!notification.read && (
                              <FaCircle className="text-blue-500 h-2 w-2 mt-1.5 mr-2 flex-shrink-0" />
                            )}
                            <div className="flex-1">
                              <p className="poppins-medium text-sm text-gray-800">{notification.title}</p>
                              <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                              <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-gray-500">
                        No notifications
                      </div>
                    )}
                  </div>

                  <div className="p-3 border-t border-gray-200 bg-gray-50">
                    <button 
                      className="w-full text-center text-sm text-blue-600 hover:text-blue-800"
                      onClick={() => setShowNotifications(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
            <button className="text-gray-600 hover:text-blue-600 focus:outline-none">
              <FaUserCircle className="h-6 w-6" />
            </button>
          </div>
        </div>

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
              href="/interview-prep" 
              className={`poppins-medium px-3 py-2 rounded-md ${
                pathname === '/interview-prep' 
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
