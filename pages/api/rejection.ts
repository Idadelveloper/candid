// pages/api/rejection.ts
import type { NextApiRequest, NextApiResponse } from "next";

type RejectionResponse = {
    message: string;
    secondChanceUnlocked: boolean;
    talentPoolPosition: number;
};

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<RejectionResponse>
) {
    // In real app, you’d update DB to add candidate to talent pool
    // For MVP, we just mock response

    const response: RejectionResponse = {
        message: "You’ve been added to the Talent Pool. Keep improving your skills!",
        secondChanceUnlocked: Math.random() > 0.5, // 50% chance unlocked for demo
        talentPoolPosition: Math.floor(Math.random() * 100) + 1, // Random position
    };

    res.status(200).json(response);
}
