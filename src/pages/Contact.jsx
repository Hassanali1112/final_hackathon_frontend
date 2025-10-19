"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import { session } from "./Auth";

import ContactForm from "../components/ContactForm";
import ImageContainer from "../components/ImageContainer";
// import { useUserContext } from "../context";

const Contact = () => {
  
  //   const { activeUserData } = useUserContext();
  //   const user = localStorage.getItem("user")

  // useEffect(()=>{
  //   console.log(activeUserData)
  //   console.log("user", user)
  // })

  
  // const navigate = useNavigate();

  // const checkUserAvailability = async () => {
  //   return await session();
  // };

  // useEffect(() => {
  //   const fetchUser = async () => {
  //     try {
  //       const response = await checkUserAvailability();
  //       setData(response);
  //     } catch (error) {
  //       console.error("Session check error:", error);
  //     }
  //   };

  //   fetchUser();

  //   if (!data) {
  //     navigate("/contact");
  //   } else {
  //     navigate("/dashboard");
  //   }
  // }, [data, navigate]);

  // const handleChange = (e) => {
  //   setForm({ ...form, [e.target.name]: e.target.value });
  // };

 

  return (
    <main className="min-h-screen">
      {/* 50/50 Split Layout */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Image Section - 50% on large screens, 100% on mobile */}
        <section className="w-full lg:w-1/2 order-1 lg:order-1">
          <ImageContainer 
                    imageUrl="https://images.unsplash.com/photo-1529675641475-78780f1fd4b0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      title="Welcome Back"
                      description="Continue your learning journey with our comprehensive student portal."
                      alt="Students using digital learning platform"
                    />
        </section>

        {/* Form Section - 50% on large screens, 100% on mobile */}
        <section className="w-full lg:w-1/2 order-2 lg:order-2">
          <ContactForm
            // form={form}
            // setForm={setForm}
            // handleSubmit={handleSubmit}
            // isSubmitting={isSubmitting}
          />
        </section>
      </div>
    </main>
  );
};

export default Contact;

// "use client";

// import { useState, useEffect } from "react";
// import Input from "../components/Input";
// import { useNavigate } from "react-router-dom";
// import { session } from "./Auth";

// const Contact = () => {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [data, setData] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();

//   const checkUserAvailiblity = async () => {
//     return await session();
//   };

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const response = await checkUserAvailiblity();
//         setData(response);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     fetchUser();
//     if (!data) {
//       navigate("/contact");
//     } else {
//       navigate("/dashboard");
//     }
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 1000));

//     alert("Thank you for contacting us! We'll get back to you soon.");
//     setForm({ name: "", email: "", message: "" });
//     setIsSubmitting(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white">
//         <div className="absolute inset-0 bg-black/20"></div>
//         <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
//           <div className="text-center max-w-4xl mx-auto">
//             <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
//               Get In{" "}
//               <span className="bg-gradient-to-r from-blue-200 to-indigo-200 bg-clip-text text-transparent">
//                 Touch
//               </span>
//             </h1>
//             <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
//               Have questions? We'd love to hear from you. Send us a message and
//               we'll respond as soon as possible.
//             </p>
//           </div>
//         </div>
//         <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-50 to-transparent"></div>
//       </section>

//       {/* Main Contact Section */}
//       <section className="py-12 sm:py-16 lg:py-20">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
//             {/* Contact Form */}
//             <div className="order-2 lg:order-1">
//               <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-10 border border-blue-100">
//                 <div className="text-center mb-6 sm:mb-8">
//                   <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
//                     Send Us a{" "}
//                     <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//                       Message
//                     </span>
//                   </h2>
//                   <p className="text-gray-600 text-sm sm:text-base">
//                     Fill out the form below and we'll get back to you within 24
//                     hours.
//                   </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div className="space-y-4">
//                     <div className="relative">
//                       <Input
//                         label="Full Name"
//                         name="name"
//                         value={form.name}
//                         onChange={handleChange}
//                         placeholder="Enter your full name"
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
//                         required
//                       />
//                     </div>

//                     <div className="relative">
//                       <Input
//                         label="Email Address"
//                         name="email"
//                         type="email"
//                         value={form.email}
//                         onChange={handleChange}
//                         placeholder="Enter your email address"
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
//                         required
//                       />
//                     </div>

//                     <div className="relative">
//                       <label className="block text-sm font-semibold text-gray-700 mb-2">
//                         Message
//                       </label>
//                       <textarea
//                         name="message"
//                         value={form.message}
//                         onChange={handleChange}
//                         rows="5"
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
//                         placeholder="Tell us how we can help you..."
//                         required
//                       />
//                     </div>
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-200 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//                   >
//                     {isSubmitting ? (
//                       <div className="flex items-center justify-center">
//                         <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                         Sending Message...
//                       </div>
//                     ) : (
//                       "Send Message"
//                     )}
//                   </button>
//                 </form>
//               </div>
//             </div>

//             {/* Contact Image & Info */}
//             <div className="order-1 lg:order-2">
//               <div className="relative group mb-8">
//                 <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
//                 <img
//                   src="https://images.unsplash.com/photo-1529675641475-78780f1fd4b0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//                   alt="Contact us - Student support team"
//                   className="relative w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
//                   loading="lazy"
//                 />
//               </div>

//               {/* Contact Information Cards */}
//               <div className="space-y-4">
//                 {[
//                   {
//                     icon: "📧",
//                     title: "Email Us",
//                     info: "support@studentportal.com",
//                     description: "Send us an email anytime!",
//                     gradient: "from-blue-500 to-blue-600",
//                   },
//                   {
//                     icon: "📞",
//                     title: "Call Us",
//                     info: "+1 (555) 123-4567",
//                     description: "Mon-Fri from 8am to 6pm",
//                     gradient: "from-indigo-500 to-indigo-600",
//                   },
//                   {
//                     icon: "📍",
//                     title: "Visit Us",
//                     info: "123 Education St, Learning City",
//                     description: "Come say hello at our office",
//                     gradient: "from-blue-600 to-indigo-600",
//                   },
//                 ].map((contact, index) => (
//                   <div
//                     key={index}
//                     className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-6 border border-gray-100 group hover:-translate-y-1"
//                   >
//                     <div className="flex items-start space-x-4">
//                       <div
//                         className={`w-12 h-12 bg-gradient-to-r ${contact.gradient} rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}
//                       >
//                         {contact.icon}
//                       </div>
//                       <div className="flex-1">
//                         <h3 className="font-bold text-gray-800 text-sm sm:text-base mb-1">
//                           {contact.title}
//                         </h3>
//                         <p className="text-blue-600 font-semibold text-sm sm:text-base mb-1">
//                           {contact.info}
//                         </p>
//                         <p className="text-gray-500 text-xs sm:text-sm">
//                           {contact.description}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12 sm:mb-16">
//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
//               Frequently Asked{" "}
//               <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//                 Questions
//               </span>
//             </h2>
//             <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
//               Find quick answers to common questions about our student portal.
//             </p>
//           </div>

//           <div className="max-w-4xl mx-auto space-y-4">
//             {[
//               {
//                 question: "How do I apply for a course?",
//                 answer:
//                   "Simply log into your dashboard, browse available courses, and click 'Apply' on your desired course. You'll be guided through the application process step by step.",
//               },
//               {
//                 question: "How long does the approval process take?",
//                 answer:
//                   "Course approvals typically take 2-3 business days. You'll receive email notifications and can check your application status in real-time through your dashboard.",
//               },
//               {
//                 question: "Can I modify my application after submission?",
//                 answer:
//                   "Yes, you can edit your application within 24 hours of submission. After that, please contact our support team for assistance with any changes.",
//               },
//               {
//                 question: "What if I need technical support?",
//                 answer:
//                   "Our technical support team is available 24/7. You can reach us through the contact form, email, or phone. We typically respond within 2 hours during business hours.",
//               },
//             ].map((faq, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl shadow-lg p-6 sm:p-8 border border-gray-100 hover:shadow-xl transition-all duration-300"
//               >
//                 <h3 className="font-bold text-gray-800 text-base sm:text-lg mb-3">
//                   {faq.question}
//                 </h3>
//                 <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
//                   {faq.answer}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Support Hours Section */}
//       <section className="py-12 sm:py-16 lg:py-20">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl shadow-2xl p-8 sm:p-12 text-white text-center">
//             <h2 className="text-2xl sm:text-3xl font-bold mb-4">
//               Need Immediate Help?
//             </h2>
//             <p className="text-blue-100 text-base sm:text-lg mb-6 max-w-2xl mx-auto">
//               Our support team is here to help you succeed. Don't hesitate to
//               reach out!
//             </p>
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
//               <div className="text-center">
//                 <div className="text-2xl sm:text-3xl font-bold mb-2">24/7</div>
//                 <div className="text-blue-200 text-sm sm:text-base">
//                   Email Support
//                 </div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl sm:text-3xl font-bold mb-2">
//                   2 Hours
//                 </div>
//                 <div className="text-blue-200 text-sm sm:text-base">
//                   Average Response
//                 </div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl sm:text-3xl font-bold mb-2">99.9%</div>
//                 <div className="text-blue-200 text-sm sm:text-base">
//                   Satisfaction Rate
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Contact;
