import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import dotenv from "dotenv";

import AdminModel from "../lib/models/AdminModel.js";
import { ConnectDB } from "../lib/config/db.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await ConnectDB();

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await AdminModel.create({
      email: "admin@gmail.com",
      password: hashedPassword
    });

    console.log("✅ Admin Created Successfully");
    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();
