
import mongoose, { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "viewer" | "analyst" | "admin";
  status: "active" | "inactive";
}

const userSchema = new mongoose.Schema<IUser>({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["viewer", "analyst", "admin"], default: "viewer" },
  status: { type: String, enum: ["active", "inactive"], default: "active" }
}, { timestamps: true });

// export default mongoose.model<IUser>("User", userSchema);

const User = mongoose.model<IUser>("User",userSchema)

 export default User