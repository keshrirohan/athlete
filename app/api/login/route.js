import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(req) {
  if (!JWT_SECRET) {
    console.error("Missing JWT_SECRET");
    return new Response(
      JSON.stringify({ message: "Server misconfiguration" }),
      { status: 500 }
    );
  }

  try {
    const { email, password } = await req.json();
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return new Response(
        JSON.stringify({ message: "Invalid email or password" }),
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return new Response(
        JSON.stringify({ message: "Invalid email or password" }),
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { id: user._id.toString(), email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Correct cookies() usage: pass object with name + value + options
    cookies().set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // seconds
    });

    return new Response(
      JSON.stringify({
        message: "Login successful",
        user: {
          id: user._id.toString(),
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/login:", error);
    return new Response(JSON.stringify({ message: "Error logging in" }), {
      status: 500,
    });
  }
}
