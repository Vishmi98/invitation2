/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";

import { connectMongoose } from "@/lib/mongodb";
import UserModel from "@/models/user.model";
import { sendErrorResponse, sendSuccessResponse } from "@/services/apiResponse";
import { generateUserToken } from "@/utils/jwt";


export async function POST(req: NextRequest) {
    try {
        await connectMongoose();

        const { email, password } = await req.json();

        if (!email || !password) {
            return sendErrorResponse("Email and password are required", 200);
        }

        const user = await UserModel.findOne({ email });

        if (!user) {
            return sendErrorResponse("User not found", 200);
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return sendErrorResponse("Invalid credentials", 200);
        }

        const token = generateUserToken({
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            mobileNumber: user.mobileNumber,
            userType: user.userType,
            isVerify: user.isVerify,
        });

        return sendSuccessResponse("User login successful", { token });
    } catch (error: any) {
        console.error("Login request error:", error);
        return sendErrorResponse(error?.message || "Unexpected error", 200);
    }
}
