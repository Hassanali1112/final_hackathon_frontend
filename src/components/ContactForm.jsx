"use client";

import { memo } from "react";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import { useContactForm } from "../hooks/useContactForm";
import { HiOutlineMailOpen } from "react-icons/hi";
import { FaPhoneFlip } from "react-icons/fa6";

const ContactForm = memo(() => {
  const { form, errors, isSubmitting, handleChange, handleSubmit } =
    useContactForm();

  return (
    <div className="h-full min-h-[400px] lg:min-h-screen flex items-center justify-center p-6 lg:p-12 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Contact{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Us
            </span>
          </h1>
          <p className="text-gray-600 text-lg">
            Send us a message and we'll respond within 24 hours.
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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

          <FormTextarea
            label="Message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us how we can help you..."
            error={errors.message}
            required
            rows={5}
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
                Sending Message...
              </div>
            ) : (
              "Send Message"
            )}
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <div className="text-2xl flex justify-center">
                <HiOutlineMailOpen className="w-[40px] h-[40px]" />
              </div>
              <div className="text-sm font-semibold text-gray-800">Email</div>
              <div className="text-sm text-blue-600">
                support@studentportal.com
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl flex justify-center">
                <FaPhoneFlip className="w-[40px] h-[40px]" />
              </div>
              <div className="text-sm font-semibold text-gray-800">Phone</div>
              <div className="text-sm text-blue-600">+923123456772</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ContactForm.displayName = "ContactForm";

export default ContactForm;
