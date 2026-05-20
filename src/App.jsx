import React, { Suspense } from 'react';
import './assets/tailwind.css';

import { Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Loading from "./components/Loading";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import GuestLayout from "./layouts/GuestLayout";

//import kebutuhan guest
import Navbar from "./components/Landing/Navbar";
import Hero from "./components/Landing/Hero";
import Categories from "./components/Landing/Categories";
import FeaturedJobs from "./components/Landing/FeaturedFoods";
import Testimonials from "./components/Landing/Testimonials";
import Footer from "./components/Landing/Footer";

// Halaman Utama
const Dashboard = React.lazy(() => import("./pages/Dashboard"))
const Orders = React.lazy(() => import("./pages/Orders"));
const Customers = React.lazy(() => import("./pages/Customers"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

// Halaman di bawah AuthLayout 
const Login = React.lazy(() => import("./pages/auth/Login"));
const Register = React.lazy(() => import("./pages/auth/Register"));
const Forgot = React.lazy(() => import("./pages/auth/Forgot"));

// Halaman di bawah GuestLayout
const LandingPage = React.lazy(() => import("./pages/guest/LandingPage"));

function App() {

  return (
    
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
        </Route>

        <Route element={<AuthLayout/>}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register/>} />
            <Route path="/forgot" element={<Forgot/>} />
        </Route>

        <Route element={<GuestLayout/>}>
            <Route path="/guest" element={<LandingPage />} />
        </Route>

      </Routes>
    </Suspense>
  )
}

export default App
