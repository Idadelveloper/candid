// pages/api/jobs.ts
import type { NextApiRequest, NextApiResponse } from "next";

type JobStage = "Applied" | "Screening" | "Interview" | "Offer" | "Rejected";

type Job = {
    jobId: number;
    title: string;
    stage: JobStage;
    frozen?: boolean;
    freezeMessage?: string;
};

const jobsData: Job[] = [
    {
        jobId: 1,
        title: "Frontend Developer",
        stage: "Interview",
    },
    {
        jobId: 2,
        title: "Backend Developer",
        stage: "Applied",
        frozen: true,
        freezeMessage: "We’re reviewing your profile. You’re still being considered!",
    },
    {
        jobId: 3,
        title: "Fullstack Engineer",
        stage: "Screening",
    },
];

export default function handler(req: NextApiRequest, res: NextApiResponse<Job[]>) {
    res.status(200).json(jobsData);
}
