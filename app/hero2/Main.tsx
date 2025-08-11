import Image from 'next/image'
import React from 'react'

function Main() {
  return (
    <div>
      <div>
        <div>
            <p className="font-bold font-sans text-6xl text-gray-800 pt-28 p-6">You name it, we’ve <br /> figured it out.</p>
        </div>
        <div className="overflow-hidden w-full">
        <div className='flex animate-scroll'>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
            <div className='border-2 border-blue-500 w-[400px] h-80 rounded-2xl m-6 p-6'>
                <p className='text-7xl text-blue-500 font-bold'>"</p>
                <p className='font-bold text-blue-500 text-5xl'>Access Naira & <br /> USD investments</p>
            </div>
        </div>
        </div>
      </div>
      <div className='mt-20'>
        <div className='flex'>
            <Image src="/cowrywise-app.png" alt="cowrywise-app" height={450} width={420} className='ml-30' />
        </div>
      </div>
    </div>
  )
}

export default Main
