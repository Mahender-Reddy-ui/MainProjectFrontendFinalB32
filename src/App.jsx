import React, { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/shared/Navbar";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Home from "./components/Home";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";
import Companies from "./components/admin/Companies";
import CompanyCreate from "./components/admin/CompanyCreate";
import CompanySetup from "./components/admin/CompanySetup";
import AdminJobs from "./components/admin/AdminJobs";
import PostJob from "./components/admin/postJob";
import Applicants from "./components/admin/Applicants";
import ProtectedRoute from "./components/admin/ProtectedRoute";

// Layout with Navbar
const RootLayout = ({ darkMode, setDarkMode }) => (
  <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
    <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
    <Outlet />
  </div>
);

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout darkMode={darkMode} setDarkMode={setDarkMode} />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/login", element: <Login /> },
        { path: "/signup", element: <Signup /> },
        { path: "/jobs", element: <Jobs /> },
        { path: "/description/:id", element: <JobDescription /> },
        { path: "/browse", element: <Browse /> },
        { path: "/profile", element: <Profile /> },
        { path: "/admin/companies", element: <Companies /> },
        { path: "/admin/companies/create", element: <CompanyCreate /> },
        { path: "/admin/companies/:id", element: <CompanySetup /> },
        { path: "/admin/jobs", element: <AdminJobs /> },
        {
          path: "/admin/jobs/create",
          element: (
            <ProtectedRoute>
              <PostJob />
            </ProtectedRoute>
          ),
        },
        { path: "/admin/jobs/:id/applicants", element: <Applicants /> },
      ],
    },
  ]);

  return <RouterProvider router={appRouter} />;
}

export default App;
