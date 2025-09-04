"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">
      <Link href="/" className="text-xl font-bold text-blue-400">
        DevSite
      </Link>

      <ul className="flex space-x-6">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/services">Services</Link>
        </li>
      </ul>

      <div className="space-x-4">
        {user ? (
          <>
            <Link
              href={`/dashboard/${user?.username ?? ""}`}
              className="bg-blue-500 px-4 py-2 rounded-lg"
            >
              Hello🖐️,{user?.firstName ?? "User"}
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="bg-blue-500 px-4 py-2 rounded-lg">
              Login
            </Link>
            <Link href="/signup" className="bg-green-500 px-4 py-2 rounded-lg">
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
