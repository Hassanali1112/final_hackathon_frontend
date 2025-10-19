// "use client";

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { session } from "./index";
// // import SignupImage from "../../components/SignupImage";
// import SignupForm from "../../components/SignupForm";
// import ImageContainer from "../../components/ImageContainer";

// const SignUp = () => {
//   const [isCheckingSession, setIsCheckingSession] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const checkUserSession = async () => {
//       try {
//         const response = await session();

//         console.log(response)

//         // If user is already logged in, redirect to dashboard
//         if (
//           response &&
//           response?.data?.data
//         ) {
//           navigate("/dashboard");
//         }
//       } catch (error) {
//         console.error("Session check error:", error);
//         // Continue to signup page if session check fails
//       } finally {
//         setIsCheckingSession(false);
//       }
//     };

//     checkUserSession();
//   }, [navigate]);

//   const handleSignupSuccess = (userData) => {
//     console.log("Signup successful:", userData);
//     // You can add success notification here
//     navigate("/login") // or wherever you want to redirect after signup
//   };

//   // Show loading state while checking session
//   if (isCheckingSession) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
//         <div className="flex items-center space-x-3">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           <span className="text-gray-600">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen">
//       {/* 50/50 Split Layout */}
//       <div className="flex flex-col lg:flex-row min-h-screen">
//         {/* Image Section - 50% on large screens, 100% on mobile */}
//         <section className="w-full lg:w-1/2 order-1 lg:order-1">
//           <ImageContainer
//           imageUrl="https://images.unsplash.com/photo-1529675641475-78780f1fd4b0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//             title="Welcome Back"
//             description="Continue your learning journey with our comprehensive student portal."
//             alt="Students using digital learning platform"
//           />
//         </section>

//         {/* Form Section - 50% on large screens, 100% on mobile */}
//         <section className="w-full lg:w-1/2 order-2 lg:order-2">
//           <SignupForm onSuccess={handleSignupSuccess} />
//         </section>
//       </div>
//     </main>
//   );
// };

// export default SignUp;

import { useState, useEffect } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { Link, useNavigate } from "react-router-dom";
import SocialButton from "../../components/SocialButton";
import axios from "axios";
import Loader from "../../components/Loader";
// import { session } from "./index";

const SignUp = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await session();

        if (
          response.statusText.toLowerCase() === "ok" &&
          !response.data.data.length === 0
        ) {
          navigate("/dashboard");
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      setLoader(true);
      console.log("form", form);
      const data = await axios.post(
        "http://localhost:6392/api/v1/auth/register",
        form
      );
      if (data) console.log(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoader(false);
      setForm({ fullName: "", email: "", password: "", confirmPassword: "" });
    }
  };

  return (
    <section className="min-h-full flex flex-col md:flex-row border-black/15 rounded overflow-hidden">
      {/* Left image section */}
      <div className="hidden md:block md:w-1/2 w-full">
        <img
          src="https://images.unsplash.com/photo-1529539795054-3c162aab037a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Replace with your preferred image path
          alt="Sign up"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Right form section */}
      <div className="md:w-1/2 w-full flex items-center justify-center bg-white p-8">
        <div className="max-w-md w-full space-y-6">
          <h1 className="text-3xl font-semibold text-center text-gray-800">
            Create Your Account
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Full Name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
            />
            <Input
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
            <Input
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
            />
            <Button
              type="submit"
              className="w-full flex justify-center gap-3 items-center"
            >
              {loader ? <Loader /> : ""}
              Create Account
            </Button>
            <p className="text-sm text-center text-gray-600">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
            </p>
          </form>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <hr className="flex-grow border-gray-300" />
              <span className="text-sm text-gray-500">or sign up with</span>
              <hr className="flex-grow border-gray-300" />
            </div>
            <div className="flex space-x-2 ">
              <SocialButton
                provider="google"
                onClick={() => alert("Google Login")}
              />
              <SocialButton
                provider="github"
                onClick={() => alert("GitHub Login")}
              />
              <SocialButton
                provider="linkedin"
                onClick={() => alert("LinkedIn Login")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
