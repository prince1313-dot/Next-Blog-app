'use client'

import BlogTableItem from '@/Components/AdminComponents/BlogTableItem'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from "react-toastify"

const Page = () => {

  const [blogs, setBlogs] = useState([])

  const fetchBlogs = async () => {
    const response = await axios.get('/api/blog')
    setBlogs(response.data.blogs)
  }

  const deleteBlog = async (mongoId) => {

    try {
      const response = await axios.delete('/api/blog', {
        params: { id: mongoId }
      })

      toast.success(response.data.message)
      fetchBlogs()

    } catch (error) {
      toast.error("Delete Failed")
      console.log(error)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

   return (
  <div className="flex-1 pt-8 px-6 sm:pt-14 sm:px-12 bg-gray-50 min-h-screen">

    {/* Page Title */}
    <h1 className="text-3xl font-bold text-gray-800 mb-6">
      📄 Blog Management
    </h1>

    {/* Table Container */}
    <div className="bg-white rounded-xl shadow-md border overflow-hidden">

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-600">

          {/* Table Head */}
          <thead className="text-xs uppercase bg-gray-100 text-gray-700">
            <tr>
              <th className="hidden sm:block px-6 py-4 text-left font-semibold">
                Author
              </th>

              <th className="px-6 py-4 text-left font-semibold">
                Title
              </th>

              <th className="px-6 py-4 text-left font-semibold">
                Date
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y">

            {blogs.map((item) => (
              <BlogTableItem
                key={item._id}
                mongoId={item._id}
                title={item.title}
                author={item.author}
                authorImg={item.authorImg}
                date={item.date}
                deleteBlog={deleteBlog}
              />
            ))}

          </tbody>
        </table>
      </div>

    </div>
  </div>


  )
}

export default Page
