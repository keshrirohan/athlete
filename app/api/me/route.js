import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET;

export async function GET() {
  if (!JWT_SECRET) {
    console.error("Missing JWT_SECRET");
    return new Response(
      JSON.stringify({ message: "Server misconfiguration" }),
      { status: 500 }
    );
  }

  try {
    await connectDB();

    // Correct cookies() usage (synchronous)
    const token = cookies().get("token")?.value;
    if (!token) {
      return new Response(JSON.stringify({ message: "Not authenticated" }), {
        status: 401,
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      console.error("JWT verification failed:", err);
      return new Response(JSON.stringify({ message: "Invalid token" }), {
        status: 401,
      });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return new Response(JSON.stringify({ message: "User not found" }), {
        status: 404,
      });
    }

    const { password, ...userData } = user.toObject();
    return new Response(
      JSON.stringify({
        user: {
          ...userData,
          _id: userData._id.toString(),
        },
      }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Error in /api/me:", err);
    return new Response(JSON.stringify({ message: "Internal server error" }), {
      status: 500,
    });
  }
}
