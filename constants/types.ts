/* eslint-disable @typescript-eslint/no-explicit-any */
import { Method } from "axios";

export type UserStoreUserType = {
    id: number;
    fullName: string;
    email: string;
    mobileNumber: string;
    userType: string;
    isVerify: boolean;
}

export type ApiCallOptions = {
    url: string;
    method?: Method; // GET, POST, PUT, etc.
    body?: Record<string, any>;
    params?: Record<string, any>;
    isAuth?: boolean;
}