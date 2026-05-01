import { assets, } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
const BlogItem = ({title,description,category,image,id}) => {
  return (
    <div className='max-w-[330px] sm:max-w-[300px] bg-white rounded-xl border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden'>
      <Link href={`/blogs/${id}`}>
      <div className="relative w-full h-56 overflow-hidden">
  <Image
    src={image}
    alt=''
    width={400}
    height={400}
    className='object-cover w-full h-full hover:scale-110 transition duration-500'
  />
</div>

      </Link> 
      <div className='p-5'>
  <p className='inline-block bg-black text-white text-xs px-3 py-1 rounded-full mb-3'>
    {category}
  </p>

  <h5 className='text-lg font-semibold text-gray-900 mb-2'>
    {title}
  </h5>

  <p className='text-sm text-gray-600 line-clamp-3'>
    {description}
  </p>

  <Link href={`blogs/${id}`}>
    <div className='flex items-center mt-4 text-black font-medium hover:gap-3 gap-2 transition-all'>
      Read More
      <Image src={assets.arrow} alt='' width={12}/>
    </div>
  </Link>
</div>

    </div>
  )
}

export default BlogItem
