// app/api/signup/route.js
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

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
    await connectDB();

    const body = await req.json();
    console.log("Received Body:", body);

    const {
      firstName,
      lastName,
      email,
      password,
      username,
      age,
      gender,
      dob,
      country,
      state,
      district,
      documentType,
      documentNumber,
    } = body;

    // === Validate required fields ===
    // Note: adjust which fields are truly required for your signup UX.
    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !username ||
      age === undefined ||
      !gender ||
      !dob ||
      !country ||
      !district ||
      !state ||
      !documentType ||
      !documentNumber
    ) {
      return new Response(
        JSON.stringify({ message: "All required fields must be provided" }),
        { status: 400 }
      );
    }

    // Normalize email for lookup
    const normalizedEmail = String(email).trim().toLowerCase();

    // === Check if user already exists ===
    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username }],
    });

    if (existingUser) {
      return new Response(
        JSON.stringify({
          message: "User already registered with this email or username",
        }),
        { status: 409 }
      );
    }

    // === Hash password securely ===
    const hashedPassword = await bcrypt.hash(password, 10);

    // === Create new user ===
    let newUser;
    try {
      newUser = await User.create({
        firstName,
        lastName,
        email: normalizedEmail,
        username,
        password: hashedPassword,
        age,
        gender,
        dob,
        country,
        state,
        district,
        documentType,
        documentNumber,
      });
    } catch (err) {
      // Handle duplicate-key race condition that may occur between the findOne and create
      if (err.code === 11000) {
        return new Response(
          JSON.stringify({
            message: "User already registered (duplicate key)",
            error: err.message,
          }),
          { status: 409 }
        );
      }
      throw err;
    }

    console.log("✅ User created:", newUser._id.toString());

    // Create token (use string id)
    const token = jwt.sign(
      { id: newUser._id.toString(), email: newUser.email },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // Correct cookies() usage: pass an object with name/value/options
    cookies().set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // seconds (7 days)
    });

    // Return non-sensitive user info
    return new Response(
      JSON.stringify({
        message: "Login successful",
        newUser: {
          id: newUser._id.toString(),
          username: newUser.username,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ API Error (signup):", error);
    return new Response(
      JSON.stringify({ message: "Server error", error: error.message }),
      { status: 500 }
    );
  }
}
