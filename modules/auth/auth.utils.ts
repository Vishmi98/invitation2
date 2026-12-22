import * as Yup from 'yup';

import { LoginFormType, UserType } from './auth.types';


export const userRegisterInitialValues: UserType = {
    id: 0,
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    userType: "customer",
};

export const userRegisterValidationSchema = Yup.object().shape({
    fullName: Yup.string().required("Full name is required"),
    email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    mobileNumber: Yup.string()
        .required('Mobile number is required')
        .test(
            "mobile-number-format",
            "Invalid mobile number format",
            (value) => {
                if (!value) return false;

                const digits = value.replace(/\D/g, "");
                return (
                    digits.length >= 10 &&
                    digits.length <= 15 &&
                    /^\+?[0-9\s-]+$/.test(value)
                );
            }
        )
});

export const userLoginInitialValues: LoginFormType = {
    email: "",
    password: "",
};

export const userLoginValidationSchema = Yup.object().shape({
    email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
    password: Yup.string().required("Password is required"),
});
