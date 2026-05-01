'use client'
import React, { useEffect, useState } from 'react'
import BlogItem from './BlogItem'
import axios from 'axios'

const BlogList = () => {

  const [menu, setMenu] = useState('All')
  const [blogs, setBlogs] = useState([])
  const [search, setSearch] = useState("")   // ⭐ search state

  const fetchBlogs = async () => {
    const response = await axios.get('/api/blog')
    setBlogs(response.data.blogs)
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  // ⭐ Filter Logic
  const filteredBlogs = blogs.filter((item) => {

    const matchesCategory =
      menu === "All" || item.category === menu

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div>

      {/* ⭐ Search Box */}
      <div className='flex justify-center my-8'>
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className='border px-4 py-2 w-[300px] rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black'
        />
      </div>

      {/* Category Buttons */}
      <div className='flex justify-center gap-4 my-8'>
        {["All","Technology","Startup","Lifestyle"].map((item)=>(
          <button
            key={item}
            onClick={()=> setMenu(item)}
            className={`px-5 py-2 rounded-full border transition ${
              menu === item
                ? "bg-black text-white"
                : "hover:bg-black hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className='flex flex-wrap justify-around gap-y-10 mb-16 xl:mx-24'>

        {filteredBlogs.map((item)=>(
          <BlogItem
            key={item._id}
            id={item._id}
            image={item.image}
            title={item.title}
            description={item.description}
            category={item.category}
          />
        ))}

      </div>

    </div>
  )
}

export default BlogList
