"use client";
import React, { useEffect, useState } from "react";
import LayoutWithBackground from "../components/LayoutWithBackground";
import {useRouter} from "next/navigation";

type TalentPoolResponse = {
    message: string;
    secondChanceUnlocked: boolean;
    talentPoolPosition: number;
};

export default function TalentPoolPage() {
    const router = useRouter();
    const [data, setData] = useState<TalentPoolResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTalentPool() {
            try {
                const res = await fetch("/api/rejection");
                const json = await res.json();
                setData(json);
            } catch (err) {
                console.error("Failed to fetch talent pool data", err);
            } finally {
                setLoading(false);
            }
        }
        fetchTalentPool();
    }, []);

    return (
        <LayoutWithBackground>
            {loading ? (
                <div className="flex items-center justify-center h-[70vh]">
                    <p className="text-lg font-medium">Loading Talent Pool...</p>
                </div>
            ) : !data ? (
                <div className="flex items-center justify-center h-[70vh]">
                    <p className="text-lg text-red-500">Failed to load data.</p>
                </div>
            ) : (
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <h1 className="text-4xl font-bold">Rejected</h1>
                    <p className="text-gray-600 text-lg">
                        Got rejected? Don’t worry, it’s not over! Keep improving to get another opportunity.
                    </p>

                    <div className="flex justify-center gap-8">
                        <div className="bg-[#27ABE8] text-center p-6 rounded-2xl w-52 shadow text-[#105474]">
                            <p className="font-semibold">Second Chance Status</p>
                            <p className="text-2xl mt-2 text-white">
                                {data.secondChanceUnlocked ? "Unlocked 🎉" : "🔒 Locked"}
                            </p>
                        </div>
                        <div className="bg-[#27ABE8] text-center p-6 rounded-2xl w-52 shadow text-[#105474]">
                            <p className="font-semibold">Talent Pool Position</p>
                            <p className="text-3xl text-white mt-2">{data.talentPoolPosition}</p>
                        </div>
                        <div className="bg-[#27ABE8] text-center p-6 rounded-2xl w-52 shadow text-[#105474]">
                            <p className="font-semibold">Interview Score</p>
                            <p className="text-3xl text-white mt-2">60%</p>
                        </div>
                    </div>

                    <div className="mt-10">
                        <button 
                            onClick={() => router.push("/interview-prep")}
                            className="px-8 py-3 bg-[#105474] text-white rounded-xl font-semibold hover:bg-[#27ABE8] transition">
                            Improve My Scores
                        </button>
                    </div>

                    <div className="mt-12">
                        <h2 className="text-2xl font-semibold text-center mb-8">
                            Suggested Job Listings
                        </h2>

                        <div className="flex flex-wrap justify-center gap-8">
                            {/* Job Card 1 */}
                            <div className="bg-[#D9D9D9] rounded-2xl w-[340px] p-6 shadow-md text-gray-900">
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src="/images/huddlehive.jpeg"
                                        alt="huddlehive logo"
                                        className="w-12 h-12 rounded-xl object-cover"
                                    />
                                    <div className="text-left">
                                        <p className="font-semibold text-lg">Data Analytics Intern</p>
                                        <p className="text-sm text-gray-700">Skill Match: 75%</p>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-700 leading-relaxed text-left">
                                    {`We're looking for a sharp, detail-oriented Data Analyst Intern to join
                                        our team. You'll work on real projects, helping to turn raw data into
                                        valuable business insights. This is a chance to apply your academic
                                        skills and learn from experienced data professionals in a fast-paced
                                        environment.`}
                                </p>

                                <div className="mt-6 flex justify-center">
                                    <button className="bg-[#1A7FAE] text-white font-semibold px-6 py-2 rounded-full hover:bg-[#105474] transition">
                                        Apply
                                    </button>
                                </div>
                            </div>

                            {/* Job Card 2 */}
                            <div className="bg-[#D9D9D9] rounded-2xl w-[340px] p-6 shadow-md text-gray-900">
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src="/images/hackathonparty.png"
                                        alt="huddlehive logo"
                                        className="w-12 h-12 rounded-xl object-cover"
                                    />
                                    <div className="text-left">
                                        <p className="font-semibold text-lg">Software Engineer Intern</p>
                                        <p className="text-sm text-gray-700">Skill Match: 75%</p>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-700 leading-relaxed text-left">
                                    {`Join our engineering team as a Software Engineer Intern. You'll help us
                                        build and improve software that customers use daily. This hands-on role
                                        lets you contribute to an agile development team and learn best
                                        practices from senior engineers. Join us for an amazing experience!`}
                                </p>

                                <div className="mt-6 flex justify-center">
                                    <button className="bg-[#1A7FAE] text-white font-semibold px-6 py-2 rounded-full hover:bg-[#105474] transition">
                                        Apply
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </LayoutWithBackground>
    );
}
