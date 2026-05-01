import React from 'react'
import Image from 'next/image'
import { assets } from '@/Assets/assets'

const BlogTableItem = ({authorImg,title,author,date,deleteBlog, mongoId}) => {
  const BlogDate = new Date(date);
  return (
     <tr className="hover:bg-gray-50 transition">

  {/* Author */}
  <th className="hidden sm:flex items-center gap-3 px-6 py-4 font-medium text-gray-800">

    <Image
      width={40}
      height={40}
      src={authorImg ? authorImg : assets.profile_icon}
      className="rounded-full object-cover border"
      alt=""
    />

    <p>{author || "Unknown"}</p>

  </th>

  {/* Title */}
  <td className="px-6 py-4 font-medium text-gray-700">
    {title || "No Title"}
  </td>

  {/* Date */}
  <td className="px-6 py-4 text-gray-500">
    {BlogDate.toDateString()}
  </td>

  {/* Delete Button */}
  <td className="px-6 py-4 text-center">

    <button
      onClick={() => deleteBlog(mongoId)}
      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition text-xs"
    >
      Delete
    </button>

  </td>

</tr>

  )
}

export default BlogTableItem
