// pages/api/leaderboard.ts
import type { NextApiRequest, NextApiResponse } from "next";

type LeaderboardEntry = {
    id: number;
    name: string;
    applications: number;
    badge?: string;
    rolesApplied: string[]; // New: roles the user applied to
};

// Mock data with more people and job roles
const leaderboardData: LeaderboardEntry[] = [
    { id: 1, name: "Alice", applications: 5, rolesApplied: ["Frontend Developer", "Fullstack Engineer"] },
    { id: 2, name: "Bob", applications: 3, rolesApplied: ["Backend Developer"] },
    { id: 3, name: "Carol", applications: 4, rolesApplied: ["Frontend Developer", "Backend Developer"] },
    { id: 4, name: "Dave", applications: 2, rolesApplied: ["Fullstack Engineer"] },
    { id: 5, name: "Eve", applications: 6, rolesApplied: ["Data Scientist", "Backend Developer"] },
    { id: 6, name: "Frank", applications: 1, rolesApplied: ["Frontend Developer"] },
    { id: 7, name: "Grace", applications: 3, rolesApplied: ["Fullstack Engineer"] },
    { id: 8, name: "Heidi", applications: 4, rolesApplied: ["Frontend Developer", "Data Scientist"] },
    { id: 9, name: "Ivan", applications: 2, rolesApplied: ["Backend Developer"] },
    { id: 10, name: "Judy", applications: 5,  rolesApplied: ["Fullstack Engineer", "Data Scientist"] },
];

export default function handler(req: NextApiRequest, res: NextApiResponse<LeaderboardEntry[]>) {
    const { role } = req.query; // Optional query param for filtering by job role

    let filteredData = leaderboardData;

    if (role && typeof role === "string") {
        filteredData = leaderboardData.filter(user => user.rolesApplied.includes(role));
    }

    // Sort descending by applications
    const sorted = filteredData.sort((a, b) => b.applications - a.applications);

    res.status(200).json(sorted);
}
