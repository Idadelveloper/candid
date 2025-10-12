# Candid - A Modern Job Search and Interview Preparation Platform

![Candid Landing Page](/public/images/landing.png)

## Overview

Candid is a revolutionary job search and interview preparation platform that empowers candidates with transparency and a human touch. The platform uses AI-powered insights and real-time feedback to help job seekers improve their interview skills, track their applications, and find the perfect job match.

## Features

### For Candidates

- **AI-Powered Interview Preparation**
  - Practice with AI-simulated interviews
  - Receive personalized feedback on your performance
  - Track your progress over time

- **Job Search and Matching**
  - Browse available job listings
  - Receive AI-recommended jobs based on your profile and skills
  - Apply directly through the platform

- **Application Tracking**
  - Monitor the status of your applications
  - View detailed progress through the hiring pipeline
  - Get insights on your application performance

- **Leaderboard and Gamification**
  - Compete with other candidates
  - Earn points for completing applications and interviews
  - Track your ranking and progress

- **Talent Pool**
  - Get a second chance with companies even after rejection
  - Improve your skills to unlock new opportunities
  - Receive suggested job listings based on your profile

### For Recruiters

- **Candidate Management**
  - Browse qualified candidates
  - Track candidate progress through the hiring pipeline
  - Use AI insights to make better hiring decisions

## Technology Stack

- **Frontend**
  - Next.js 15.5.4
  - React 19.1.0
  - TypeScript
  - TailwindCSS
  - Framer Motion for animations
  - Recharts for data visualization

- **Backend**
  - Next.js API Routes
  - OpenAI API integration for AI-powered features

## Screenshots

### Dashboard
![Dashboard](/public/images/hello-dashboard.png)

### Leaderboard
![Leaderboard](/public/images/leaderboard.png)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/candid.git
   cd candid
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables
   Create a `.env.local` file in the root directory with the following variables:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```

4. Run the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

```
candid/
├── app/                    # Next.js App Router
│   ├── api/                # API routes
│   ├── components/         # Shared components
│   ├── dashboard/          # Dashboard page
│   ├── find-jobs/          # Job search page
│   ├── interview-prep/     # Interview preparation page
│   ├── leaderboard/        # Leaderboard page
│   ├── live-interview/     # Live interview simulation
│   ├── talent-pool/        # Talent pool page
│   └── ...                 # Other pages
├── lib/                    # Utility functions and shared code
├── public/                 # Static assets
│   └── images/             # Images and icons
└── ...                     # Configuration files
```

## Usage

### Candidate Flow

1. Create an account or log in as a candidate
2. Complete your profile with skills and experience
3. Browse available jobs or check AI-recommended positions
4. Practice interviews with the AI interview simulator
5. Apply for jobs and track your applications
6. Check your ranking on the leaderboard

### Recruiter Flow

1. Log in as a recruiter
2. Post job listings
3. Review applications
4. Access the talent pool for potential candidates
5. Use AI insights to make better hiring decisions

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Next.js team for the amazing framework
- OpenAI for the powerful API
- All contributors who have helped shape this project
