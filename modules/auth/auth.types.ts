import { ReactNode } from "react";

export type UserType = {
    id: number;
    fullName: string;
    email: string;
    mobileNumber: string;
    password: string;
    userType: string;
}

export type UserRegisterResponseType = {
    success: boolean;
    message: string;
    data: UserType;
}

export type UserRegisterResponseDataType = {
    success: boolean;
    message: string;
    data: {
        user: UserType;
    }
}

export type LoginFormType = {
    email: string;
    password: string;
}

export type UserLoginResponseType = {
    success: boolean;
    message?: string;
    token?: string
}

export type UserLoginResponseDataType = {
    success: boolean;
    message: string;
    data: { token: string }
}

export type AuthNavbarProps = {
    activePage?: "login" | "register";
};

export type AuthPageShellProps = {
    children: ReactNode;
    activePage: "login" | "register";
};