import "dotenv/config";
import bcrypt from "bcrypt";
import User from "../models/user.model";
import { dbConnect } from "../db/db";

const seedAdmin = async () => {
  try {
    await dbConnect();

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL!;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

    const existAdmin = await User.findOne({ email: ADMIN_EMAIL });

    if (existAdmin) {
      console.log("Admin already exists!");
      process.exit(0);
    }

    const hashPass = await bcrypt.hash(ADMIN_PASSWORD, 10);

    await User.create({
      name: "Admin",
      email: ADMIN_EMAIL,
      password: hashPass,
      role: "admin",
    });

    console.log("Admin created successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();