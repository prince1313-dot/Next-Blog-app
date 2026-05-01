import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import AdminModel from "@/lib/models/AdminModel";
import { ConnectDB } from "@/lib/config/db";
import { createToken } from "@/lib/auth/auth";
import next from "next";

export async function POST(request) {
    await ConnectDB();

    const {email, password} = await request.json();

    const admin = await AdminModel.findOne({ email });
    if(!admin) {
        return NextResponse.json({ success: false, msg: "Admin not found" }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if(!isMatch) {
        return NextResponse.json({ success: false, msg: "Wrong Password" });
    }

    const token = createToken(admin._id);
    const response = NextResponse.json({
        success: true,
        msg: "Login Success"
    });

    response.cookies.set("token", token, {
        httpOnly: true,
        path:"/",
        secure: false
    });

    return response;
}