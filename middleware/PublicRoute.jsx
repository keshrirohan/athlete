// PublicRoute.jsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      // defensive: make sure username exists
      const username = user?.username ?? "";
      router.replace(`/dashboard/${username}`);
    }
  }, [user, loading, router]);

  if (loading) return <p>Loading...</p>;
  if (user) return null; // already redirecting
  return <>{children}</>;
}
