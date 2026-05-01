"use client";

import Image from "next/image";
import Link from "next/link";
import { assets } from "@/Assets/assets";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  
  const router = useRouter();
  const handleLogout = async () => {
    await axios.post("/api/auth/logout");
    router.push("/admin/login");
  };


  return (
    
    <div className="flex min-h-screen">
   <ToastContainer theme="dark"/>
      {/* ===== Sidebar ===== */}
      <aside className="w-60 bg-gray-500 text-black flex flex-col justify-between py-6 px-6">

        {/* Logo */}
        <div>
          <Link href="/">
            <Image
              src={assets.logo_light}
              alt="logo"
              width={150}
              className="mb-10 cursor-pointer"
            />
          </Link>

          {/* Menu */}
          <nav className="flex flex-col gap-6 text-lg">

            <Link
              href="/admin/addProduct"
              className="flex items-center gap-3 hover:text-gray-300 transition"
            >
              <Image src={assets.add_icon} alt="" width={20} />
              Add Blog
            </Link>

            <Link
              href="/admin/blogList"
              className="flex items-center gap-3 hover:text-gray-300 transition"
            >
              <Image src={assets.blog_icon} alt="" width={20} />
              Blog List
            </Link>

            <Link
              href="/admin/subscriptions"
              className="flex items-center gap-3 hover:text-gray-300 transition"
            >
              <Image src={assets.email_icon} alt="" width={20} />
              Subscriptions
            </Link>

          </nav>
        </div>
      </aside>

      {/* ===== Right Section ===== */}
      <div className="flex-1 flex flex-col">

        {/* ===== Top Navbar ===== */}
        <header className="flex justify-between items-center bg-white px-8 py-4 border-b shadow-sm">

          {/* Left Text */}
          <h2 className="text-xl font-semibold">
            Admin Panel
          </h2>

          {/* Right Profile */}
          <div className="flex items-center gap-3">
            <Image
              src={assets.profile_icon}
              alt="profile"
              width={40}
              className="rounded-full"
            />

            <button onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition" >
              Logout </button>
          </div>

        </header>

        {/* ===== Page Content ===== */}
        <main className="flex-1 bg-gray-100 p-8">
          {children}
        </main>

      </div>

    </div>
  );
}
