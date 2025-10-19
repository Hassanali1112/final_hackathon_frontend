"use client";

import { memo } from "react";
import { Link } from "react-router-dom";
import FormInput from "./FormInput";
import FormFileInput from "./FormFileInput";
import SocialButton from "./SocialButton";
import { useSignupForm } from "../hooks/useSignupForm";

const SignupForm = memo(({ onSuccess }) => {
  const { form, errors, isSubmitting, handleChange, handleSubmit } =
    useSignupForm();

  const onSubmit = async (e) => {
    
    const result = await handleSubmit(e);
    if (result?.success && onSuccess) {
      onSuccess(result.data);
    }
  };

  return (
    <div className="h-full min-h-[400px] lg:min-h-screen flex items-center justify-center p-6 lg:p-12 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Create Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Account
            </span>
          </h1>
          <p className="text-gray-600 text-lg">
            Join our community and start your journey today.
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

        {/* Signup Form */}
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          <FormInput
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            error={errors.name}
            required
            autoComplete="name"
          />

          <FormInput
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Choose a unique username"
            error={errors.username}
            required
            autoComplete="username"
          />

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

          <FormFileInput
            label="Profile Image"
            name="profileImage"
            onChange={handleChange}
            error={errors.profileImage}
            accept="image/jpeg,image/png,image/gif,image/webp"
          />

          <FormInput
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Create a strong password"
            error={errors.password}
            required
            autoComplete="new-password"
          />

          <FormInput
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            error={errors.confirmPassword}
            required
            autoComplete="new-password"
          />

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
                Creating Account...
              </div>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>

        {/* Social Login */}
        <div className="mt-8">
          <div className="flex items-center mb-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-4 text-sm text-gray-500 bg-gradient-to-br from-blue-50 to-indigo-50">
              or sign up with
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <SocialButton
              provider="google"
              onClick={() => console.log("Google signup")}
              className="w-full"
            />
            <SocialButton
              provider="github"
              onClick={() => console.log("GitHub signup")}
              className="w-full"
            />
            <SocialButton
              provider="linkedin"
              onClick={() => console.log("LinkedIn signup")}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
});

SignupForm.displayName = "SignupForm";

export default SignupForm;
