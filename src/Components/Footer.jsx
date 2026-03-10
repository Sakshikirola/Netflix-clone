import React from 'react'
import { FaChevronRight } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='px-6 md:px-12 lg:px-20 xl:px-30 py-10 mt-8 pb-30'>
      <p className='text-white text-center text-sm sm:text-base md:text-lg'>Ready to watch? Enter your email to create or restart your membership.</p>
      <div className='flex flex-col sm:flex-row gap-3 items-center justify-center mt-3'>
        <input type="email" placeholder='Email address'
        className='bg-black/60 border border-gray-500 rounded w-full sm:w-80 md:w-110 lg:w-140 px-4 py-4 placeholder-gray-400 font-semibold'
        />
       <button className='px-8 py-3 text-white bg-red-600 rounded text-sm sm:text-base md:text-lg font-semibold flex items-center gap-2'>
         Get Started <FaChevronRight/>  
       </button>  
      </div>   

      <p className='text-[#FFFFFFB3] mt-20 text-lg'>Questions? Call <span className='underline'>000-800-919-1743</span></p>
      <div className='mt-10 text-[#FFFFFFB3] underline grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8'>
       <ul className='flex flex-col gap-2'>
        <li>FAQ</li>
        <li>Investor Relations</li>
        <li>Privacy</li>
        <li>Speed Test</li>
       </ul>
       <ul className='flex flex-col gap-2'>
        <li>Help Centre</li>
        <li>Jobs</li>
        <li>Cookie Preferences</li>
        <li>Legal Notices</li>
       </ul>
       <ul className='flex flex-col gap-2'>
        <li>Account</li>
        <li>Ways to Watch</li>
        <li>Corporate Information</li>
        <li>Only on Netflix</li>
       </ul>
       <ul className='flex flex-col gap-2'>
        <li>Media Centre</li>
        <li>Terms of Use</li>
        <li>Contact Us</li>
       </ul> 
      </div>

      <select className="bg-black/30 text-white border border-gray-500 px-5 py-1 rounded mt-10 md:mt-15 focus:border-2 focus:border-white">
       <option className="bg-white text-black">English</option>
       <option className="bg-white text-black">Hindi</option> 
      </select>

      <p className='text-[#FFFFFFB3] mt-10 text-xs sm:text-sm max-w-2xl'>Netflix India</p>
      <p className='text-[#FFFFFFB3] mt-10 text-xs sm:text-sm max-w-2xl'>This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className='text-blue-400 underline'>Learn more.</span></p>

    </div>
  )
}

export default Footer
