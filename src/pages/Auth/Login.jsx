// "use client";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useUserContext } from "../../context/index";
// import { session } from "./index";
// // import SignupImage from "../../components/SignupImage";
// import LoginForm from "../../components/LoginForm";
// import ImageContainer from "../../components/ImageContainer";

// const Login = () => {
//   const [isCheckingSession, setIsCheckingSession] = useState(true);
//   const { setActiveUserData } = useUserContext();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const checkUserSession = async () => {
//       try {
//         const response = await session();

//         // If session check fails, stay on login page
//         if (response?.statusText?.toLowerCase() !== "ok") {
//           setIsCheckingSession(false);
//           return;
//         }

//         // If user is already logged in, redirect based on role
//         if (
//           response?.statusText?.toLowerCase() === "ok" &&
//           response?.data?.data !== 0
//         ) {
//           const userData = response.data.data;

//           if (userData?.role?.toLowerCase() === "teacher") {
//             console.log("Teacher detected, redirecting to admin...");
//             navigate("/admin");
//           } else {
//             console.log("Student detected, redirecting to dashboard...");
//             navigate("/dashboard");
//           }
//         }
//       } catch (error) {
//         console.error("Session check error:", error);
//         // Continue to login page if session check fails
//       } finally {
//         setIsCheckingSession(false);
//       }
//     };

//     checkUserSession();
//   }, [navigate]);

//   const handleLoginSuccess = (userData) => {
//     console.log("Login successful:", userData);

//     // console.log(userData)
//     setActiveUserData(userData.data.data);

//     console.log(" user data ",userData)

//     if(userData?.data.statusCode === 200){
//       navigate("/dashboard")
//     }

//     // Navigate based on user role
//     // if (userData?.role?.toLowerCase() === "student") {
//     //   navigate("/dashboard");
//     // } else if (userData?.role?.toLowerCase() === "teacher") {
//     //   navigate("/admin");
//     // } else {
//     //   // Default fallback
//     //   navigate("/dashboard");
//     // }
//   };

//   // Show loading state while checking session
//   if (isCheckingSession) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
//         <div className="flex items-center space-x-3">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           <span className="text-gray-600">Checking session...</span>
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
//             imageUrl="https://images.unsplash.com/photo-1529675641475-78780f1fd4b0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//             title="Welcome Back"
//             description="Continue your learning journey with our comprehensive student portal."
//             alt="Students using digital learning platform"
//           />
//         </section>

//         {/* Form Section - 50% on large screens, 100% on mobile */}
//         <section className="w-full lg:w-1/2 order-2 lg:order-2">
//           <LoginForm onSuccess={handleLoginSuccess} />
//         </section>
//       </div>
//     </main>
//   );
// };

// export default Login;

import { useState, useEffect } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { Link, useNavigate } from "react-router-dom";
import SocialButton from "../../components/SocialButton";
import axios from "axios";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loader, setLoader] = useState(false);
  // const { setActiveUserData } = useUserContext();
  const { login, user } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      console.log("user", user);
      navigate("/dashboard");
    } else {
      console.log("no user");
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoader(true);
      console.log("form", form);
      const response = await axios.post(
        "http://localhost:6392/api/v1/auth/login",
        form,
        {
          withCredentials: true,
        }
      );

      console.log(response);

      console.log("user", response.data.data.user);

      login(response.data.data.user);

      if (response.data.data.user) {
        navigate("/dashboard/members");
      }

      // if (response && response.data.success) {
      //   if (response.data.user.role.toLowerCase() === "student") {
      //     setActiveUserData(response.data.user);
      //     navigate("/dashboard");
      //   } else {
      //     setActiveUserData(response.data.user);
      //     navigate("/admin");
      //   }
      // }
    } catch (error) {
      console.log(error);
    } finally {
      setLoader(false);
      setForm({ name: "", email: "", password: "", confirmPassword: "" });
    }

    setForm({ email: "", password: "" });
  };

  return (
    <>
      <section className="min-h-full flex flex-col md:flex-row rounded border-black/15 overflow-hidden">
        {/* Left image section */}
        <div className="hidden md:block md:w-1/2 w-full">
          <img
            src="https://images.unsplash.com/photo-1529675641475-78780f1fd4b0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Replace with your preferred image path
            alt="Login"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right form section */}
        <div className="md:w-1/2 w-full flex items-center justify-center p-8 bg-white">
          <div className="max-w-md w-full space-y-6">
            <h1 className="text-3xl font-semibold text-center text-gray-800">
              Welcome Back
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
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
              <Button
                type="submit"
                className="w-full flex justify-center items-center gap-3"
              >
                {loader ? <Loader /> : ""}
                Login
              </Button>
              <p className="text-sm text-center text-gray-600">
                Don't have an account?{" "}
                <Link to="/signup" className="text-blue-600 hover:underline">
                  Sign Up
                </Link>
              </p>
            </form>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <hr className="flex-grow border-gray-300" />
                <span className="text-sm text-gray-500">or continue with</span>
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
    </>
  );
};

export default Login;
