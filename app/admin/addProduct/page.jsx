'use client'
import { assets } from '@/Assets/assets'
import React, { useState } from 'react'
import Image from 'next/image'
import axios from 'axios'
import { toast } from 'react-toastify'

const Page = () => {
  const [image, setImage] = useState(false)

  const [data, setData] = useState({
    title: '',
    description: '',
    category: 'Startup',
    author: 'Alex Bennett',
    authorImg: '/author_img.png',
  })

  const onchangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    try {
      const formData = new FormData()
      formData.append('title', data.title)
      formData.append('description', data.description)
      formData.append('category', data.category)
      formData.append('author', data.author)
      formData.append('authorImg', data.authorImg)
      formData.append('image', image)

      const response = await axios.post('/api/blog', formData)

      if (response.data.success) {
        toast.success(response.data.msg)
        setImage(false)
        setData({
          title: '',
          description: '',
          category: 'Startup',
          author: 'Alex Bennett',
          authorImg: '/author_img.png',
        })
      } else {
        toast.error('Error')
      }
    } catch (error) {
      toast.error('Upload failed')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex justify-center items-start py-12 px-4">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Create Blog Post
        </h1>

        {/* Upload Image */}
        <div>
          <p className="text-lg font-medium text-gray-700 mb-2">
            Upload Thumbnail
          </p>

          <label
            htmlFor="image"
            className="block w-full cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-black transition"
          >
            <div className="flex justify-center">
              <Image
                src={!image ? assets.upload_area : URL.createObjectURL(image)}
                alt="upload"
                width={200}
                height={100}
                className="rounded-lg object-cover"
              />
            </div>
          </label>

          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>

        {/* Title */}
        <div>
          <p className="text-lg font-medium text-gray-700 mb-2">
            Blog Title
          </p>

          <input
            name="title"
            onChange={onchangeHandler}
            value={data.title}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            type="text"
            placeholder="Enter blog title"
            required
          />
        </div>

        {/* Description */}
        <div>
          <p className="text-lg font-medium text-gray-700 mb-2">
            Blog Description
          </p>

          <textarea
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            name="description"
            onChange={onchangeHandler}
            value={data.description}
            placeholder="Write content here"
            rows={6}
            required
          />
        </div>

        {/* Category */}
        <div>
          <p className="text-lg font-medium text-gray-700 mb-2">
            Blog Category
          </p>

          <select
            name="category"
            onChange={onchangeHandler}
            value={data.category}
            className="w-48 px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="Startup">Startup</option>
            <option value="Technology">Technology</option>
            <option value="Lifestyle">Lifestyle</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full h-12 bg-black text-white rounded-xl font-semibold hover:opacity-90 transition"
        >
          Add Blog
        </button>
      </form>
    </div>
  )
}

export default Page
