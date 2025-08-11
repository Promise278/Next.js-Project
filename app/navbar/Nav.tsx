import React from 'react'
import { IoIosArrowDown } from "react-icons/io";
import { IoIosPlayCircle } from "react-icons/io";
import Image from 'next/image';


function Nav() {
  return (
    <div>
      <div className='bg-white fixed shadow-md bg-transparent h-18 top-0 left-0 w-full z-10 p-6 flex justify-between backdrop-blur-md'>
        <div>
          <Image src="/logo-cowry.png" alt="logo" width={200} height={150} className='-mt-1' />
        </div>
        <div className='flex gap-8'>
            <div>
                <p className='text-blue-900 opacity-50 flex gap-1.5'>Personal<IoIosArrowDown className='mt-1 cursor-pointer' /></p>
            </div>
            <div>
                <p className='text-blue-900 opacity-50 flex gap-1.5'>Business<IoIosArrowDown className='mt-1 cursor-pointer' /></p>
            </div>
            <div>
                <p className='text-blue-900 opacity-50 flex gap-1.5'>Developer<IoIosArrowDown className='mt-1 cursor-pointer' /></p>
            </div>
            <div>
                <p className='text-blue-900 opacity-50 flex gap-1.5'>Learn<IoIosArrowDown className='mt-1 cursor-pointer' /></p>
            </div>
        </div>
        <div className='flex gap-6'>
          <button className='text-blue-500 font-bold font-mono text-l cursor-pointer'>Log In</button>
          <button className='bg-blue-500 shadow-md rounded-md text-white text-l h-12 w-40 font-bold -mt-3 cursor-pointer hover:bg-blue-900'>Sign Up For Free</button>
        </div>
      </div>
      <div className="relative w-full h-screen overflow-hidden">
        <video src="/hero-video.mp4" autoPlay muted loop className="absolute top-16 left-0 w-full h-full object-cover z-0"></video>
      </div>
      <div className='absolute top-1/3 left-6 text-left'>
        <p className='text-7xl text-gray-800 font-bold' style={{ fontFamily: "'Quicksand', sans-serif" }}>Put your <br />money to work</p>
        <p className='text-2xl font-semibold text-gray-800 pt-4'>Invest wisely likemoyosoluwa</p>
        <div className='mt-6 flex gap-6'>
          <input type="email" placeholder='Your email....' className='text-blue-900 h-12 w-76 bg-white p-4 border-2 border-blue-300 rounded-md'  />
          <button className='w-48 h-12 bg-blue-700 cursor-pointer font-semibold text-white text-xl rounded-md shadow-md'>Start Investing</button>
        </div>
        <div>
          <p className='cursor-pointer flex gap-2 pt-4'><IoIosPlayCircle className='mt-1' size={20} color='gray' />See how 1M+ customers are investing</p>
        </div>
        </div>
    </div>
  )
}

export default Nav
