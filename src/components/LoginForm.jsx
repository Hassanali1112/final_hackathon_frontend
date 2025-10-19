"use client";

import { memo } from "react";
import { Link } from "react-router-dom";
import FormInput from "./FormInput";
import SocialButton from "./SocialButton";
import { useLoginForm } from "../hooks/useLoginForm";

const LoginForm = memo(({ onSuccess }) => {
  const { form, errors, isSubmitting, handleChange, handleSubmit } =
    useLoginForm();

  const onSubmit = async (e) => {
    const result = await handleSubmit(e, onSuccess);
    console.log("result =>",result)
    return result;
  };

  return (
    <div className="h-full min-h-[400px] lg:min-h-screen flex items-center justify-center p-6 lg:p-12 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Welcome{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Back
            </span>
          </h1>
          <p className="text-gray-600 text-lg">
            Sign in to continue your academic journey.
          </p>
        </div>

        {/* General Error */}
        {errors.general && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-sm text-red-600" role="alert">
              {errors.general}
            </p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          <FormInput
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            error={errors.email}
            required
            autoComplete="email"
          />

          <FormInput
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            error={errors.password}
            required
            autoComplete="current-password"
          />

          {/* Forgot Password Link */}
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Forgot your password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="
              w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white 
              px-6 py-4 rounded-xl font-semibold text-lg
              hover:from-blue-700 hover:to-indigo-700 
              focus:ring-4 focus:ring-blue-200 focus:outline-none
              transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              disabled:hover:shadow-none
            "
            aria-describedby={isSubmitting ? "submit-status" : undefined}
          >
            {isSubmitting ? (
              <div
                className="flex items-center justify-center"
                id="submit-status"
              >
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Signing In...
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Signup Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>

        {/* Social Login */}
        <div className="mt-8">
          <div className="flex items-center mb-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-4 text-sm text-gray-500 bg-gradient-to-br from-blue-50 to-indigo-50">
              or continue with
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <SocialButton
              provider="google"
              onClick={() => console.log("Google login")}
              className="w-full"
            />
            <SocialButton
              provider="github"
              onClick={() => console.log("GitHub login")}
              className="w-full"
            />
            <SocialButton
              provider="linkedin"
              onClick={() => console.log("LinkedIn login")}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
});

LoginForm.displayName = "LoginForm";

export default LoginForm;
