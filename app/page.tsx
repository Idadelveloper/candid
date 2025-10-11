import Image from "next/image";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center p-8">
        <div className="max-w-7xl mx-auto w-full">
          {/* Temporary content - This should be replaced with actual home page content */}
          <div className="text-center mb-12">
            <h1 className="poppins-bold text-4xl text-gray-800 mb-4">Welcome to Candid</h1>
            <p className="poppins-medium text-xl text-gray-600 mb-8">
              Your platform for job applications and interview preparation
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="/candidate-login"
                className="bg-blue-600 text-white poppins-medium px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
              >
                Login as Candidate
              </a>
              <a
                href="/recruiter-login"
                className="border border-blue-600 text-blue-600 poppins-medium px-6 py-3 rounded-md hover:bg-blue-50 transition-colors"
              >
                Login as Recruiter
              </a>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="poppins-semibold text-xl mb-4 text-gray-800">Track Applications</h2>
              <p className="poppins-regular text-gray-600">
                Keep track of all your job applications in one place with our intuitive dashboard.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="poppins-semibold text-xl mb-4 text-gray-800">Practice Interviews</h2>
              <p className="poppins-regular text-gray-600">
                Prepare for your interviews with our mock interview platform and improve your skills.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="poppins-semibold text-xl mb-4 text-gray-800">Leaderboard</h2>
              <p className="poppins-regular text-gray-600">
                Compare your performance with other candidates and see where you stand.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
