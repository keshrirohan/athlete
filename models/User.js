// models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    dob: { type: String, required: true },
    country: { type: String, required: true },
    state: { type: String, required: true },
    district: { type: String, required: true }, // optional already
    documentType: { type: String, required: true },
    documentNumber: { type: String, required: true },
  },
  { timestamps: true }
);

// reuse existing model if present (prevents OverwriteModelError in dev/HMR)
const User = mongoose.models.User ?? mongoose.model("User", UserSchema);
export default User;
