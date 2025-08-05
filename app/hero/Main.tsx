import React from 'react'
import { IoIosPlayCircle } from "react-icons/io";

function Main() {
  return (
    <>
    <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap');
        `}
      </style>
    <div className='p-6'>
      <div>
        <div>
          <p className='font-bold text-7xl text-gray-800 pt-28'>Get a <span className='italic font-light'>little</span> richer <br /> each day</p>
          <p className='text-gray-900 font-semi-bold text-3xl pt-8'>One small step today, a giant leap for <br /> tomorrow.</p>
          <button className='bg-blue-700 shadow-md rounded-md text-white text-l h-12 w-52 font-bold cursor-pointer mt-12'>Start Building Wealth</button>
        </div>
        
      </div>
    </div>
    </>
  )
}

export default Main
