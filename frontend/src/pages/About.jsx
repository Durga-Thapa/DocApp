import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='px-4 md:px-20 py-10'>
      {/* Header */}
      <div className='text-center text-2xl text-gray-500'>
        <p>
          ABOUT <span className='text-gray-700 font-medium'>US</span>
        </p>
      </div>

      {/* Content Section */}
      <div className='my-10 flex flex-col md:flex-row gap-10 items-center'>
        {/* Image */}
        <img
          className='w-full md:max-w-[360px] rounded-lg'
          src={assets.about_image}
          alt='About us'
        />

        {/* Text Content */}
        <div className='flex flex-col gap-4 md:w-2/3 text-sm text-gray-600'>
          <p>
            Welcome to <b className="text-gray-800">Prescripto</b> – your trusted partner in healthcare. Prescripto makes it easy to book doctor appointments online by connecting you with verified healthcare professionals. View profiles, check availability, and schedule visits in just a few clicks.
          </p>
          <p>
            We aim to simplify healthcare access and save your time. Our vision is to empower everyone with easy, reliable, and fast access to quality medical care — anytime, anywhere.
          </p>
          <b className='text-gray-800 text-base mt-2'>Our Vision</b>
          <p>
            To become the leading digital healthcare platform that empowers every individual to take control of their health by providing easy access to quality medical care — anytime, anywhere.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className='text-xl my-6 font-medium text-gray-800'>
        WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span>
      </div>

      <div className='grid md:grid-cols-3 gap-6 text-sm text-gray-600'>
        {/* Efficiency */}
        <div className='border px-6 py-6 rounded-lg hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer'>
          <h3 className='font-semibold text-gray-700 mb-2'>Efficiency</h3>
          <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
        </div>

        {/* Convenience */}
        <div className='border px-6 py-6 rounded-lg hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer'>
          <h3 className='font-semibold text-gray-700 mb-2'>Convenience</h3>
          <p>Access to a network of trusted healthcare professionals in your area.</p>
        </div>

        {/* Personalization */}
        <div className='border px-6 py-6 rounded-lg hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer'>
          <h3 className='font-semibold text-gray-700 mb-2'>Personalization</h3>
          <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
        </div>
      </div>
    </div>
  )
}

export default About
