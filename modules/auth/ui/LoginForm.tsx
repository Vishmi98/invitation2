"use client";

import { userLogin } from "@/modules/auth/auth.service";
import {
  userLoginInitialValues,
  userLoginValidationSchema,
} from "@/modules/auth/auth.utils";
import type { LoginFormType } from "@/modules/auth/auth.types";
import { handleSaveCookieToken } from "@/utils/cookie.util";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (
    values: LoginFormType,
    { setSubmitting, setStatus }: FormikHelpers<LoginFormType>
  ) => {
    setStatus(undefined);

    try {
      const response = await userLogin({
        email: values.email.trim(),
        password: values.password,
      });

      if (!response.success || !response.token) {
        setStatus(response.message || "Unable to log in. Please try again.");
        return;
      }

      handleSaveCookieToken(response.token);
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setStatus("Unable to connect. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center px-6 py-8 sm:px-10 lg:px-10 lg:py-10">
      <div className="relative w-full max-w-[400px]">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a68545]">
          Welcome back
        </p>
        <h1 className="mt-3 font-script text-[48px] leading-[0.92] text-[#5b4a2f] sm:text-[58px]">
          Log in to your account
        </h1>
        <p className="mt-4 text-base italic leading-relaxed text-[#6f614c]">
          Continue creating a wedding invitation as memorable as your love story.
        </p>

        <Formik<LoginFormType>
          initialValues={userLoginInitialValues}
          validationSchema={userLoginValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, status }) => (
            <Form className="mt-7 space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.16em] text-[#7d6131]">
                  Email address
                </span>
                <Field
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-10 w-full rounded-xl border border-[#e1d5be] bg-[#faf6ee]/70 px-4 text-base text-[#4a3f2e] outline-none transition placeholder:text-[#a99980] focus:border-[#b08d4c] focus:bg-white focus:ring-4 focus:ring-[#b08d4c]/15"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-1 text-xs text-[#9b3d31]"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.16em] text-[#7d6131]">
                  Password
                </span>
                <span className="relative block">
                  <Field
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="h-10 w-full rounded-xl border border-[#e1d5be] bg-[#faf6ee]/70 px-4 pr-20 text-base text-[#4a3f2e] outline-none transition focus:border-[#b08d4c] focus:bg-white focus:ring-4 focus:ring-[#b08d4c]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute inset-y-0 right-4 my-auto text-sm font-semibold text-[#8a6a2f] hover:text-[#5b4a2f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08d4c]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </span>
                <ErrorMessage
                  name="password"
                  component="p"
                  className="mt-1 text-xs text-[#9b3d31]"
                />
              </label>

              {status && (
                <p role="alert" className="rounded-xl bg-[#f8e5df] px-4 py-3 text-sm text-[#7b2f24]">
                  {status}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-full bg-[#5b4a2f] px-6 text-sm font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_28px_rgba(91,74,47,0.22)] transition hover:bg-[#433724] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#b08d4c]/35 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Logging in..." : "Log in"}
                {!isSubmitting && <span aria-hidden="true" className="text-xl">&rarr;</span>}
              </button>
            </Form>
          )}
        </Formik>

        <p className="mt-6 text-center text-sm text-[#8b7f6c]">
          New to Wedding Invitations?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#8a6a2f] underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}