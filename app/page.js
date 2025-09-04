"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function Home() {
  const { user, login } = useAuth();

  const handleDemoLogin = () => {
    // Simulate getting token from API
    login("sample-auth-token-123");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between container mx-auto px-6 pt-20 md:pt-28">
        {/* Left Content */}
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Build Your Web Projects Faster with{" "}
            <span className="text-blue-600">DevSite</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            A modern platform to create, collaborate, and launch your ideas
            seamlessly. Perfect for developers, startups, and creators.
          </p>
          <div className="mt-6 flex space-x-4">
            {user ? (
              <Link
                href="/profile"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Go to Profile
              </Link>
            ) : (
              <>
                <Link
                  href="/signup"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Get Started
                </Link>
                <button
                  onClick={handleDemoLogin}
                  className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
                >
                  Demo Login
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0">
          <img
            src="https://illustrations.popsy.co/white/dev-productivity.svg"
            alt="Hero Illustration"
            className="w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 mt-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Why Choose DevSite?
          </h2>
          <p className="text-center text-gray-600 mt-2">
            Everything you need to build, launch, and scale your project.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
              <img
                src="https://illustrations.popsy.co/white/coding.svg"
                alt="Feature 1"
                className="w-20 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Fast Development</h3>
              <p className="mt-2 text-gray-600">
                Build apps quickly with our streamlined tools and templates.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
              <img
                src="https://illustrations.popsy.co/white/teamwork.svg"
                alt="Feature 2"
                className="w-20 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Collaboration</h3>
              <p className="mt-2 text-gray-600">
                Work seamlessly with your team in real-time.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
              <img
                src="https://illustrations.popsy.co/white/launch.svg"
                alt="Feature 3"
                className="w-20 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Launch Ready</h3>
              <p className="mt-2 text-gray-600">
                Deploy your project with a single click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-blue-600 py-16">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-3xl font-bold">
            Ready to take your project to the next level?
          </h2>
          <p className="mt-2 text-lg">
            Join DevSite today and start building without limits.
          </p>
          <div className="mt-6">
            <Link
              href="/signup"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-12">
        <p>© {new Date().getFullYear()} DevSite. All rights reserved.</p>
      </footer>
    </div>
  );
}
