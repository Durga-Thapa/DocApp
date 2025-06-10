import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctor = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] =useState(false)
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (!speciality) {
      setFilterDoc(doctors)
      return
    }
    const decodedSpeciality = speciality.replace(/-/g, ' ').toLowerCase()

    setFilterDoc(
      doctors.filter(doc =>
        doc.speciality.toLowerCase().includes(decodedSpeciality)
      )
    )
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div className='p-5'>
      <p className='text-gray-600 text-lg'>Browse through our specialist doctors.</p>

      <div className='flex flex-col sm:flex-row items-start gap-8 mt-6'>
      <button className={`py-1 px-3 border rounded tex-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white':''}`} onClick={()=>setShowFilter(prev=> !prev)}>Filters</button>
        {/* Left Side: Speciality List */}
        <div className={` sm:w-1/4 w-full ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <div className='flex flex-col gap-4 text-sm text-gray-700'>
            <p onClick={() => navigate('/doctors/general-physician')} className='w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer'>General Physician</p>
            <p onClick={() => navigate('/doctors/gynecologist')} className='w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer'>Gynecologist</p>
            <p onClick={() => navigate('/doctors/dermatologist')} className='w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer'>Dermatologist</p>
            <p onClick={() => navigate('/doctors/pediatricians')} className='w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer'>Pediatricians</p>
            <p onClick={() => navigate('/doctors/neurologist')} className='w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer'>Neurologist</p>
            <p onClick={() => navigate('/doctors/gastroenterologist')} className='w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer'>Gastroenterologist</p>
          </div>
        </div>

        {/* Right Side: Doctor Cards */}
        <div className='sm:w-3/4 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
          {filterDoc.map((item) => (
            <div
              key={item._id}
              onClick={() => navigate(`/appointment/${item._id}`)}
              className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-300 shadow-sm bg-white'
            >
              <img
                className='bg-blue-50 w-full object-contain max-h-60 p-2'
                src={item.image}
                alt={item.name}
              />
              <div className='p-4'>
                <div className='flex items-center gap-2 text-sm text-green-500 mb-1'>
                  <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                  <p>Available</p>
                </div>
                <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                <p className='text-gray-600 text-sm'>{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Doctor
