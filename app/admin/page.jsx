'use client'
import axios from "axios";
import React, {useEffect, useState} from "react";

export default function AdminHome() {
  const [blogCount, setBlogCount] = useState(0);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [blogs, setBlogs] = useState([])

  const fetchDashboardData = async () => {
    const blogRes = await axios.get('/api/blog')
    setBlogCount(blogRes.data.blogs.length)
    setBlogs(blogRes.data.blogs)

    const subRes = await axios.get('/api/email')
    setSubscriberCount(blogRes.data.emails.length)
  }

  useEffect(() => {
    fetchDashboardData();
  },[])

  return (

    <div >
      <h1 className="text-3xl font-bold mb-8 ">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Blogs</h2>
          <p className="text-2xl mt-2">{blogCount}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Subscribers</h2>
          <p className="text-2xl mt-2">{subscriberCount}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Views</h2>
          <p className="text-2xl mt-2">Coming Soonn</p>
        </div>

      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4"> Recent Blogs</h2>
      <div className="bg-white rounded-lg shadow p-4">
        {blogs.slice(0,5).map((item) => (
          <p key={item._id} className="border-b py-2">{item.title}</p>
        ))}
      </div>
    </div>
  );
}
