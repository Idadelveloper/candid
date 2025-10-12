import Image from "next/image";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { 
  FaChartLine, 
  FaClipboardCheck, 
  FaUserTie, 
  FaUsers, 
  FaLaptopCode, 
  FaRobot, 
  FaBriefcase 
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-r from-blue-50 to-blue-100 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center">
              {/* Left content - Text and buttons */}
              <div className="w-full md:w-3/5 mb-8 md:mb-0 md:pr-8">
                <h1 className="poppins-bold text-5xl md:text-6xl text-gray-800 mb-6 leading-tight">
                  A <span className="text-[#27ABE8]">candid</span> approach to job and talent hunting
                </h1>
                <p className="poppins-medium text-xl text-gray-600 mb-8 max-w-2xl">
                    {`Empowering candidates with transparency and a human touch.
                        We're revolutionizing the job search process with AI-powered insights and real-time feedback.`}
                </p>
                <div className="flex gap-4 flex-wrap">
                  <a
                    href="/candidate-login"
                    className="bg-[#27ABE8] text-white poppins-medium px-8 py-4 rounded-md hover:bg-[#105474] transition-colors shadow-md"
                  >
                    Login as Candidate
                  </a>
                  <a
                    href="/recruiter-login"
                    className="border-2 border-[#27ABE8] text-[#27ABE8] poppins-medium px-8 py-4 rounded-md hover:bg-blue-50 transition-colors"
                  >
                    Login as Recruiter
                  </a>
                </div>
              </div>

              {/* Right content - Image */}
              <div className="w-full md:w-2/5">
                <div className="relative h-80 md:h-96">
                  <Image
                    src="/images/landing.png"
                    alt="Candid Platform"
                    fill
                    style={{ objectFit: 'contain' }}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features Section */}
        <section className="w-full py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="poppins-bold text-4xl text-gray-800 mb-4">Core Features</h2>
              <p className="poppins-medium text-xl text-gray-600 max-w-3xl mx-auto">
                Our platform offers a comprehensive suite of tools designed to make your job search more effective and transparent.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaRobot className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">AI Feedback on Interviews</h3>
                <p className="poppins-regular text-gray-600">
                  Receive personalized feedback on your interview performance to help you improve.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaChartLine className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">Scoring Categories</h3>
                <p className="poppins-regular text-gray-600">
                  Get scored on different aspects of your application and interviews to identify strengths and areas for improvement.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaClipboardCheck className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">Progress & Leaderboard</h3>
                <p className="poppins-regular text-gray-600">
                  Track your progress and see how you rank against other candidates on the leaderboard.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaUserTie className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">AI Recruiter Buddy</h3>
                <p className="poppins-regular text-gray-600">
                  Get guidance and tips from our AI recruiter to help you navigate the job search process.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaBriefcase className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">Recommended Roles</h3>
                <p className="poppins-regular text-gray-600">
                  Discover job opportunities that match your skills, experience, and preferences.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaLaptopCode className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">Mock Interviews</h3>
                <p className="poppins-regular text-gray-600">
                  Practice different types of interviews to build confidence and improve your skills.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaUsers className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">Apply with Friends</h3>
                <p className="poppins-regular text-gray-600">
                  Collaborate with friends during your job search for mutual support and motivation.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-[#27ABE8] mb-4">
                  <FaChartLine className="h-12 w-12" />
                </div>
                <h3 className="poppins-semibold text-xl mb-3 text-gray-800">Real-time Status</h3>
                <p className="poppins-regular text-gray-600">
                  Stay updated on the status of your applications in real-time with our tracking system.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="w-full py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="poppins-bold text-4xl text-gray-800 mb-4">Our Values</h2>
              <p className="poppins-medium text-xl text-gray-600 max-w-3xl mx-auto">
                  {`We're committed to making the job search process more human, transparent, and empowering.`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="bg-blue-100 rounded-full p-4 inline-flex mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#27ABE8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="poppins-semibold text-2xl mb-4 text-gray-800">Empowering</h3>
                <p className="poppins-regular text-gray-600">
                  We give candidates the tools and insights they need to take control of their job search and career development.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="bg-blue-100 rounded-full p-4 inline-flex mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#27ABE8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="poppins-semibold text-2xl mb-4 text-gray-800">Transparency</h3>
                <p className="poppins-regular text-gray-600">
                  We believe in clear, honest communication throughout the job application process, eliminating uncertainty.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="bg-blue-100 rounded-full p-4 inline-flex mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#27ABE8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="poppins-semibold text-2xl mb-4 text-gray-800">Human</h3>
                <p className="poppins-regular text-gray-600">
                  We put people at the center of everything we do, creating a supportive and personalized experience.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
