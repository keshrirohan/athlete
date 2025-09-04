import { cookies } from "next/headers";

export async function POST() {
  try {
    // Either delete or expire the cookie. Using set with expires is fine.
    cookies().set({
      name: "token",
      value: "",
      path: "/",
      expires: new Date(0),
    });

    return new Response(JSON.stringify({ message: "Logged out successfully" }), {
      status: 200,
    });
  } catch (err) {
    console.error("Error in /api/logout:", err);
    return new Response(JSON.stringify({ message: "Error logging out" }), {
      status: 500,
    });
  }
}
