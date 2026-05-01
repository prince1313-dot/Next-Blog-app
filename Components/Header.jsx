import React, { useState } from 'react'
import Image from 'next/image'
import { assets } from '../Assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';

const Header = () => {
  const [email, setEmail] = useState("");
  const onSubmitHandler = async(e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("email",email);
    const response = await axios.post('/api/email', formData);
    if(response.data.success){
      toast.success(response.data.msg);
      setEmail("");
    }
    else {
      toast.error("Error")
    }
  }
  return (
  <div className='bg-gradient-to-b from-gray-50 to-white py-6 px-6 md:px-16 lg:px-28 border-b'>
    <div className='flex justify-between items-center'>
      <Image src={assets.logo} alt='' width={180} className='w-[140px] sm:w-auto transition hover:scale-105'/>

      <button className='flex items-center gap-2 font-medium py-2 px-6 border border-black rounded-lg shadow-md hover:bg-black hover:text-white transition-all duration-300'>
        Get Started 
        <Image src={assets.arrow} alt='' />
      </button>
    </div>

    <div className='text-center my-14'>
      <h1 className='text-4xl sm:text-6xl font-bold '>
        Latest Blogs
      </h1>

      <p className='mt-6 max-w-[750px] mx-auto text-gray-600 text-sm sm:text-lg '>
        Discover ideas, startup journeys, technology trends and lifestyle insights.
      </p>

      <form className='flex justify-between max-w-[520px] mx-auto mt-10 border rounded-lg shadow-md overflow-hidden'>
        <input
          type="email"
          placeholder='Enter your email'
          className='flex-1 pl-4 py-3 outline-none'
        />
        <button className='bg-black text-white px-6 hover:bg-gray-800 transition'>
          Subscribe
        </button>
      </form>
    </div>
  </div>
)

}

export default Header
