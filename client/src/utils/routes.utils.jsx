import React from "react";
import { Outlet } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  Add,
  Gig,
  Gigs,
  MyGigs,
  Home,
  Message,
  Messages,
  Orders,
  Login,
  Register,
  Pay,
  Success,
  PostJob,
  MyJobs,
  ViewBids,
  MyProjects,
  ProjectDashboard,
  CreateRequest,
  BrowseJobs,
  JobDetails,
  BrowseRequests,
  RequestDetails,
  FreelancerProfile,
  
} from "../pages";

import { Navbar, Footer } from "../components";

const Layout = () => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </QueryClientProvider>
  );
};

const Routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      // General & Gig Routes
      { path: "/", element: <Home /> },
      { path: "/gigs", element: <Gigs /> },
      { path: "/gig/:id", element: <Gig /> },
      
      // Order & Payment Routes
      { path: "/orders", element: <Orders /> },
      { path: "/pay/:id", element: <Pay /> },
      { path: "/success", element: <Success /> },
      
      // Messaging Routes
      { path: "/messages", element: <Messages /> },
      { path: "/message/:id", element: <Message /> },

      // Seller (Freelancer) Specific Routes
      { path: "/mygigs", element: <MyGigs /> },
      { path: "/add", element: <Add /> },

      // Client Specific Routes
      { path: "/post-job", element: <PostJob /> },
      { path: "/my-jobs", element: <MyJobs /> },
      { path: "/my-jobs/:jobId/bids", element: <ViewBids /> },

      // Job Marketplace for Freelancers
      { path: "/jobs", element: <BrowseJobs /> },
      { path: "/jobs/:jobId", element: <JobDetails /> },

      // Project & Team Management Routes
      { path: "/my-projects", element: <MyProjects /> },
      { path: "/projects/:projectId", element: <ProjectDashboard /> },
      { path: "/projects/:projectId/create-request", element: <CreateRequest /> },

      // Collaboration Request Routes for Freelancers
      { path: "/requests", element: <BrowseRequests /> },
      { path: "/requests/:requestId", element: <RequestDetails /> },
       { // Add this new route for freelancer profiles
        path: "/users/:id",
        element: <FreelancerProfile />,
      },  
      
    ],
  },
  // Standalone Authentication Routes
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
];

export default Routes;