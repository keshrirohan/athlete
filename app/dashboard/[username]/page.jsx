// app/dashboard/[username]/page.jsx
"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Protected from "@/middleware/Protected"; // <-- ensure this path matches where Protected.jsx lives
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const params = useParams();
  const usernameParam = params?.username ?? "";

  const { user, loading } = useAuth();

  // If logged-in user doesn't match the URL username, replace the URL
  useEffect(() => {
    if (!loading && user && usernameParam && user.username !== usernameParam) {
      router.replace(`/dashboard/${user.username}`);
    }
  }, [loading, user, usernameParam, router]);

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (!user) return null; // Protected will redirect — keep this to avoid flicker

  return (
    <Protected>
      <div className="max-w-3xl mx-auto p-6 mt-8 bg-white shadow rounded">
        <h1 className="text-2xl font-bold mb-4">
          Welcome, {user.firstName} {user.lastName} 👋
        </h1>

        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Age:</strong> {user.age ?? "N/A"}
        </p>
        <p>
          <strong>Gender:</strong> {user.gender ?? "N/A"}
        </p>
        <p>
          <strong>DOB:</strong> {user.dob ?? "N/A"}
        </p>
        <p>
          <strong>Location:</strong> {user.district ?? ""}
          {user.district ? ", " : ""}
          {user.state ?? ""}
          {user.state ? ", " : ""}
          {user.country ?? ""}
        </p>
        <p>
          <strong>Document:</strong> {user.documentType ?? "N/A"}
          {user.documentNumber ? ` - ${user.documentNumber}` : ""}
        </p>
      </div>
    </Protected>
  );
}
