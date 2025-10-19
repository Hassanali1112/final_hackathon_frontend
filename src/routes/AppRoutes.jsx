// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import { useState } from "react";

// // Pages
// import SignUp from "./pages/SignUp";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import UploadReport from "./pages/UploadReport";
// import ViewReport from "./pages/ViewReport";
// import Chat from "./pages/Chat";
// import AddVitals from "./pages/AddVitals";

// function App() {
//   const [isAuth, setIsAuth] = useState(localStorage.getItem("token"));

//   return (
//     <Router>
//       <Routes>
//         {/* Auth Pages */}
//         <Route
//           path="/signup"
//           element={
//             !isAuth ? (
//               <SignUp setIsAuth={setIsAuth} />
//             ) : (
//               <Navigate to="/dashboard" />
//             )
//           }
//         />
//         <Route
//           path="/login"
//           element={
//             !isAuth ? (
//               <Login setIsAuth={setIsAuth} />
//             ) : (
//               <Navigate to="/dashboard" />
//             )
//           }
//         />

//         {/* Protected Pages */}
//         {isAuth && (
//           <>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/upload-report" element={<UploadReport />} />
//             <Route path="/view-report/:id" element={<ViewReport />} />
//             <Route path="/chat" element={<Chat />} />
//             <Route path="/add-vitals" element={<AddVitals />} />
//           </>
//         )}

//         {/* Default */}
//         <Route
//           path="*"
//           element={<Navigate to={isAuth ? "/dashboard" : "/login"} />}
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";

import Login from "../pages/Auth/Login";
import SignUp from "../pages/Auth/SignUp";

import Layout from "../pages/Layout";

import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";
import Dashboard from "../pages/Dashboard";
import UploadReport from "../pages/UploadReport";
import AddManualVitals from "../pages/AddManualVitals";
import ViewReport from "../pages/ViewReport";
import TimelineView from "../pages/TimelineView";
import DashboardLayout from "../components/DashboardLayout";
import DashboardMembers from "../pages/DashboardMembers";
import MemberDetails from "../pages/MemberDetails";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Login />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Route>
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardMembers />} />
        {/* <Route path="/dashboard/members" element={<DashboardMembers />} /> */}
        <Route path="dashboard/member/:id" element={<MemberDetails />} />
        <Route path="/dashboard/upload-report" element={<UploadReport />} />
        <Route
          path="/dashboard/add-manual-vitals"
          element={<AddManualVitals />}
        />
        <Route path="/dashboard/view-report" element={<ViewReport />} />
        <Route path="/dashboard/timeline-view" element={<TimelineView />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
