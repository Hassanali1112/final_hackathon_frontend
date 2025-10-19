import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <>
      <main className="flex-grow container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
