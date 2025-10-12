'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PointsCard from '../components/PointsCard';
import TopRankerCard from '../components/TopRankerCard';
import RankingCard from '../components/RankingCard';
import { FaMedal, FaUsers, FaCoins, FaFilter, FaUserPlus } from 'react-icons/fa';
import LayoutWithBackground from "@/app/components/LayoutWithBackground";

export default function Leaderboard() {
  const userData = {
    id: 'user123',
    name: 'The Hack Sisters',
    avatar: '/images/huddlehive.jpeg',
    points: 4500,
    friends: 5,
    applications: 50,
    position: 15,
    field: 'Software Engineering'
  };

  const topRankers = [
    {
      id: 'user1',
      position: 1,
      name: 'Alex Johnson',
      avatar: '/images/huddlehive.jpeg',
      applications: 120,
      points: 9800,
      field: 'Data Science'
    },
    {
      id: 'user2',
      position: 2,
      name: 'Sam Taylor',
      avatar: '/images/huddlehive.jpeg',
      applications: 95,
      points: 8500,
      field: 'UX Design'
    },
    {
      id: 'user3',
      position: 3,
      name: 'Jordan Lee',
      avatar: '/images/huddlehive.jpeg',
      applications: 88,
      points: 7200,
      field: 'Product Management'
    }
  ];

  // Mock rankings data (positions 4 and below)
  const rankings = [
    {
      id: 'user4',
      position: 4,
      name: 'Casey Morgan',
      avatar: '/images/huddlehive.jpeg',
      applications: 75,
      points: 6800,
      field: 'Software Engineering'
    },
    {
      id: 'user5',
      position: 5,
      name: 'Riley Smith',
      avatar: '/images/huddlehive.jpeg',
      applications: 68,
      points: 6200,
      field: 'Data Science'
    },
    {
      id: 'user6',
      position: 6,
      name: 'Taylor Wilson',
      avatar: '/images/huddlehive.jpeg',
      applications: 62,
      points: 5900,
      field: 'Marketing'
    },
    {
      id: 'user7',
      position: 7,
      name: 'Jamie Garcia',
      avatar: '/images/huddlehive.jpeg',
      applications: 58,
      points: 5500,
      field: 'Finance'
    },
    {
      id: 'user8',
      position: 8,
      name: 'Drew Martinez',
      avatar: '/images/huddlehive.jpeg',
      applications: 55,
      points: 5200,
      field: 'Software Engineering'
    },
    {
      id: 'user123',
      position: 15,
      name: 'The Hack Sisters',
      avatar: '/images/huddlehive.jpeg',
      applications: 50,
      points: 4500,
      field: 'Software Engineering'
    }
  ];

  const [filter, setFilter] = useState('all');

  const filteredRankings = rankings.filter(ranker => {
    if (filter === 'all') return true;
    if (filter === 'field' && ranker.field === userData.field) return true;
    return false;
  });

  return (
    <div className="min-h-screen bg-gray-50">
        <LayoutWithBackground>
      <div className="p-8">
        <div className="max-w-7xl mx-auto">

          <div className="bg-white rounded-3xl shadow-md p-8 mb-8 flex justify-between items-center relative overflow-hidden">
            <div className="flex-1 z-10">
              <h1 className="poppins-bold text-4xl text-gray-800 mb-2">Leaderboard</h1>
              <p className="poppins-medium text-xl text-gray-600 max-w-2xl">
                See how you rank against other candidates. Earn points by completing applications, 
                taking mock interviews, and improving your profile.
              </p>
            </div>
            <div className="relative w-1/3 h-56">
              <Image
                src="/images/leaderboard.png"
                alt="Leaderboard illustration"
                fill
                style={{ objectFit: 'contain', objectPosition: 'center right' }}
                priority
              />
            </div>
          </div>

          {/* User stats section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="md:col-span-1 grid grid-cols-1 md:grid-cols-2 gap-6">
              <PointsCard
                value={userData.points}
                label="points earned"
                icon={FaCoins}
                iconColor="text-white"
              />
              <PointsCard
                value={userData.friends}
                label="friends on the leaderboard"
                icon={FaUsers}
                iconColor="text-white"
              />
            </div>
            <div className="md:col-span-1 p-6 flex items-center">
              <div className="flex-1">
                <h3 className="poppins-semibold text-xl text-gray-800 mb-2">Invite Friends</h3>
                <p className="poppins-regular text-gray-600">
                  Invite your friends to join Candid and earn bonus points when they sign up and complete their first application.
                </p>
              </div>
              <button className="bg-[#105474] text-white poppins-medium px-4 py-2 rounded-xl hover:bg-[#0c3f58] transition-colors flex items-center">
                <FaUserPlus className="mr-2" />
                Invite
              </button>
            </div>
          </div>

          {/* Top 3 rankers section */}
          <h2 className="poppins-semibold text-2xl text-gray-800 mb-4">Top Performers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {topRankers.map((ranker) => (
              <TopRankerCard
                key={ranker.id}
                position={ranker.position as 1 | 2 | 3}
                name={ranker.name}
                avatar={ranker.avatar}
                applications={ranker.applications}
                points={ranker.points}
              />
            ))}
          </div>

          <div className="bg-[#105474] rounded-t-lg shadow-md p-6 mb-8 text-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="poppins-semibold text-2xl text-white">Other Rankings</h2>

              <div className="flex items-center">
                <FaFilter className="text-white mr-2" />
                <select 
                  className="border border-gray-300 rounded-md p-2 poppins-medium text-gray-700 bg-white"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Fields</option>
                  <option value="field">Same Field as You</option>
                </select>
              </div>
            </div>

            {userData.position > 10 && (
              <div className="mb-4 p-3 bg-[#0c3f58] rounded-lg border border-blue-300">
                <p className="poppins-medium text-white">
                  Your current position: <span className="poppins-bold">#{userData.position}</span>
                </p>
              </div>
            )}

            <div>
              {filteredRankings.length > 0 ? (
                filteredRankings.map((ranker, index) => (
                  <React.Fragment key={ranker.id}>
                    <RankingCard
                      position={ranker.position}
                      name={ranker.name}
                      avatar={ranker.avatar}
                      applications={ranker.applications}
                      points={ranker.points}
                      isCurrentUser={ranker.id === userData.id}
                      field={ranker.field}
                    />
                    {index < filteredRankings.length - 1 && (
                      <div className="border-t border-white opacity-20"></div>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <p className="poppins-medium text-white text-center py-8">No rankings match the selected filter.</p>
              )}
            </div>
          </div>
        </div>
      </div>
        </LayoutWithBackground>
      <Footer />
    </div>
  );
}
