import { assets } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'

const Footer = () => {
  return (
    <div className='bg-black text-white py-8 mt-20'>
  <div className='flex flex-col sm:flex-row justify-between items-center max-w-6xl mx-auto px-6 gap-6'>

    <Image src={assets.logo_light} alt='' width={140} />

    <p className='text-gray-400 text-sm'>
      © 2026 Blogger. All rights reserved.
    </p>

    <div className='flex gap-4'>
      <Image src={assets.facebook_icon} alt='' width={35} className='hover:scale-110 transition'/>
      <Image src={assets.twitter_icon} alt='' width={35} className='hover:scale-110 transition'/>
      <Image src={assets.googleplus_icon} alt='' width={35} className='hover:scale-110 transition'/>
    </div>

  </div>
</div>

  )
}

export default Footer 
