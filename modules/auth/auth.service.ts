import { LoginFormType, UserLoginResponseDataType, UserLoginResponseType, UserRegisterResponseDataType, UserType } from "./auth.types";

import apiCall from "@/services/api.services";
import { URL } from "@/constants/config";


export const userRegister = async (body: UserType): Promise<UserRegisterResponseDataType> => {
    const response: UserRegisterResponseDataType = await apiCall({
        url: `${URL}/user/register`,
        method: 'POST',
        body: body,
        isAuth: false,
    });

    return response;
};

export const userLogin = async ({ email, password }: LoginFormType): Promise<UserLoginResponseType> => {
    const response: UserLoginResponseDataType = await apiCall({
        url: `${URL}/user/login`,
        method: 'POST',
        body: { email, password },
        isAuth: false
    })

    if (response?.success) {
        return {
            success: true,
            message: response?.message,
            token: response?.data?.token
        }
    }
    else {
        return {
            success: false,
            message: response?.message,
        }
    }
};