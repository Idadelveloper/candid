'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ApplicationCard from '../components/ApplicationCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { FaTrophy, FaFilter } from 'react-icons/fa';

// Data interfaces
interface InterviewDatum {
    name: string;
    value: number;
}

interface Application {
    id: number;
    companyLogo: string;
    jobTitle: string;
    currentStep: number;
}

export default function Dashboard() {
    const userData = {
        name: "The Hack Sisters",
        applicationsSent: 50,
        interviewScore: 60,
        leaderboardPosition: 15
    };


    const applicationData = [
        { month: 'Jan', applications: 4 },
        { month: 'Feb', applications: 7 },
        { month: 'Mar', applications: 5 },
        { month: 'Apr', applications: 10 },
        { month: 'May', applications: 8 },
        { month: 'Jun', applications: 16 }
    ];

    const interviewData: InterviewDatum[] = [
        { name: 'Technical', value: 70 },
        { name: 'Behavioral', value: 85 },
        { name: 'Problem Solving', value: 65 },
        { name: 'Communication', value: 80 }
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    const applications: Application[] = [
        {
            id: 1,
            companyLogo: '/images/huddlehive.jpeg',
            jobTitle: 'HuddleHive Graduate Scheme 2026',
            currentStep: 2
        },
        {
            id: 2,
            companyLogo: '/images/huddlehive.jpeg',
            jobTitle: 'HuddleHive Software Engineer',
            currentStep: 0
        },
        {
            id: 3,
            companyLogo: '/images/huddlehive.jpeg',
            jobTitle: 'HuddleHive Product Manager',
            currentStep: 4
        }
    ];

    const [filter, setFilter] = useState('all');

    const filteredApplications = applications.filter(app => {
        if (filter === 'all') return true;
        if (filter === 'submitted' && app.currentStep >= 1) return true;
        if (filter === 'interview' && app.currentStep >= 3) return true;
        if (filter === 'accepted' && app.currentStep === 4) return true;
        return false;
    });

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="p-8">
                <div className="max-w-7xl mx-auto">

                    {/* Welcome Card */}
                    <div className="bg-white rounded-lg shadow-md p-8 mb-8 flex justify-between items-center relative overflow-hidden">
                        <div className="flex-1 z-10">
                            <h2 className="poppins-bold text-4xl text-gray-800">Welcome Back,</h2>
                            <h1 className="poppins-semibold text-3xl text-blue-600 mb-6">{userData.name}</h1>
                            <p className="poppins-medium text-xl text-gray-600">Your candid insights are ready!</p>
                        </div>
                        <div className="absolute bottom-0 right-8 w-1/4 h-72 translate-y-1/4">
                            <Image
                                src="/images/hello-dashboard.png"
                                alt="Welcome illustration"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'bottom right' }}
                                priority
                            />
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center">
                            <h1 className="poppins-bold text-6xl text-blue-600 mb-2">{userData.applicationsSent}</h1>
                            <p className="poppins-medium text-gray-600 text-center">applications sent</p>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center">
                            <h1 className="poppins-bold text-6xl text-blue-600 mb-2">{userData.interviewScore}%</h1>
                            <p className="poppins-medium text-gray-600 text-center">interview score</p>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center">
                            <div className="flex items-center">
                                <FaTrophy className="text-yellow-500 text-4xl mr-2" />
                                <h1 className="poppins-bold text-6xl text-blue-600">{userData.leaderboardPosition}</h1>
                            </div>
                            <p className="poppins-medium text-gray-600 text-center">leaderboard position</p>
                        </div>
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {/* Bar Chart */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="poppins-semibold text-xl mb-4 text-gray-800">Applications Over Time</h2>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={applicationData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="month" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="applications" fill="#3B82F6" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Pie Chart */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="poppins-semibold text-xl mb-4 text-gray-800">Interview Performance</h2>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        {/* @ts-ignore */}
                                        <Pie
                                            data={interviewData as any}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={80}
                                            fill="#8884d8"
                                            labelLine={false}
                                            label={(props: any) => {
                                                const name: string = props.name;
                                                const percent: number = Number(props.percent ?? 0);
                                                return `${name}: ${(percent * 100).toFixed(0)}%`;
                                            }}
                                        >
                                            {interviewData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Live Applications */}
                    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="poppins-semibold text-2xl text-gray-800">Live Applications</h2>
                            <div className="flex items-center">
                                <FaFilter className="text-gray-600 mr-2" />
                                <select
                                    className="border border-gray-300 rounded-md p-2 poppins-medium text-gray-700"
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value)}
                                >
                                    <option value="all">All Applications</option>
                                    <option value="submitted">Submitted</option>
                                    <option value="interview">Interview Stage</option>
                                    <option value="accepted">Accepted</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {filteredApplications.length > 0 ? (
                                filteredApplications.map(app => (
                                    <ApplicationCard
                                        key={app.id}
                                        companyLogo={app.companyLogo}
                                        jobTitle={app.jobTitle}
                                        currentStep={app.currentStep}
                                    />
                                ))
                            ) : (
                                <p className="poppins-medium text-gray-600 text-center py-8">No applications match the selected filter.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

