import React from "react";
import AdminProfile from "../components/AdminProfile";
import AdminBlogs from "../components/AdminBlogs";
import AdminProject from "../components/AdminProject";

const AdminDashboard = () => {
  return (
    <div>
      <AdminProfile />
      <AdminBlogs />
      <AdminProject />
    </div>
  );
};

export default AdminDashboard;
