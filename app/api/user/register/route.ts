/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";

import { connectMongoose } from "@/lib/mongodb";
import UserModel from "@/models/user.model";
import { sendErrorResponse, sendSuccessResponse } from "@/services/apiResponse";


export async function POST(req: NextRequest) {
    try {
        await connectMongoose();

        const body = await req.json();
        const { fullName, email, mobileNumber, password, userType } = body;

        // Validate required fields
        if (!fullName || !email || !mobileNumber || !password || !userType) {
            return sendErrorResponse("All fields are required", 200);
        }

        // Check if user already exists
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return sendErrorResponse("An account with this email already exists", 200);
        }

        const last = await UserModel.findOne().sort({ id: -1 });
        const nextId = last ? last.id + 1 : 1;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            id: nextId,
            fullName,
            email,
            mobileNumber,
            password: hashedPassword,
            userType,
        });

        return sendSuccessResponse("User Registered Successfully", {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                mobileNumber: user.mobileNumber,
                userType: user.userType,
            },
        });
    } catch (error: any) {
        console.error("Error registering user:", error);
        return sendErrorResponse(error?.message || "Unexpected error", 200);
    }
}
