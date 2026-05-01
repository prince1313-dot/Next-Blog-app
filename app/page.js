"use client"
import Header from "../Components/Header";
import BlogList from "../Components/BlogList";
import Footer from "../Components/Footer";  
import {  ToastContainer } from "react-toastify"; 
import 'react-toastify/dist/ReactToastify.css';

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
    <ToastContainer theme="dark" />
    <Header/>
    <BlogList/>
    <Footer/>
    </div>
      )
}