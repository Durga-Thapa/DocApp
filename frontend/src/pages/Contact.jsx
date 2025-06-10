import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className='px-6 md:px-28 py-16'>
      {/* Header */}
      <div className='text-center text-3xl font-semibold text-gray-600 mb-14'>
        <p>
          CONTACT <span className='text-gray-800'>US</span>
        </p>
      </div>

      {/* Main Content */}
      <div className='flex flex-col md:flex-row gap-16 items-center mb-32'>
        {/* Image */}
        <img
          className='w-full md:max-w-[400px] rounded-xl shadow-md'
          src={assets.contact_image}
          alt="Contact Illustration"
        />

        {/* Text Section */}
        <div className='flex flex-col gap-8 text-[17px] text-gray-700 leading-relaxed'>
          <div>
            <p className='text-xl font-bold text-gray-800 mb-1'>Our Office</p>
            <p>1055 Baneshwor Chowk,<br />Kathmandu, Nepal</p>
            <p className='mt-4'>Tel: <span className='font-medium'>0123678</span><br />Email: <span className='font-medium'>durgaathapa25@gmail.com</span></p>
          </div>

          <div>
            <p className='text-xl font-bold text-gray-800 mb-1'>Careers at Prescripto</p>
            <p>Join our growing team and help build the future of digital healthcare. Learn more about our departments and available roles.</p>
          </div>

          <button className='mt-4 border border-black px-8 py-4 text-base rounded hover:bg-black hover:text-white transition-all duration-300'>
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  )
}

export default Contact
