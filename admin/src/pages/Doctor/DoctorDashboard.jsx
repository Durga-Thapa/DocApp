import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'

export const DoctorDashboard = () => {
  const { dToken, dashData, getDashData, completeAppointment, cancelAppointment } = useContext(DoctorContext)
  const { slotDateFormat } = useContext(AppContext)

  useEffect(() => {
    if (dToken) {
      getDashData()
    }
  }, [dToken])

  // Debugging IDs
  useEffect(() => {
    if (dashData?.latestAppointments) {
      console.log('Appointment IDs:', dashData.latestAppointments.map(item => item._id || item.id || 'no id'));
    }
  }, [dashData])

  return dashData && (
    <div className='m-5'>
      <div className='flex flex-wrap gap-3'>
        {/* Earnings */}
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14' src={assets.earning_icon} alt="" />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.earnings}</p>
            <p className='text-gray-400'>Earning</p>
          </div>
        </div>

        {/* Appointments */}
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14' src={assets.appointments_icon} alt="" />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.appointments}</p>
            <p className='text-gray-400'>Appointments</p>
          </div>
        </div>

        {/* Patients */}
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14' src={assets.patients_icon} alt="" />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.patients}</p>
            <p className='text-gray-400'>Patients</p>
          </div>
        </div>
      </div>

      <div className='bg-white'>
        <div className='flex items-center gap-2.5 px-4 py-4 mt-10 rounded-t border'>
          <img src={assets.list_icon} alt="" />
          <p className='font-semibold'>Latest Booking</p>
        </div>

        <div className='pt-4 border border-t-0'>
          {
            dashData.latestAppointments.map((item, index) => {
              const appointmentId = item._id || item.id || '';

              return (
                <div className='flex items-center px-6 py-3 gap-3 hover:bg-gray-100' key={appointmentId || index}>
                  <img className='rounded-full w-10' src={item.userData.image} alt="" />
                  <div className="flex-1 text-sm">
                    <p className='text-gray-800 font-medium'>{item.userData.name}</p>
                    <p className='text-gray-600'>{slotDateFormat(item.slotDate)}</p>
                  </div>
                  {
                    item.cancelled
                      ? <p className='text-red-400'>Cancelled</p>
                      : item.isCompleted
                        ? <p className='text-green-400'>Completed</p>
                        : <div className='flex'>
                            <img onClick={() => cancelAppointment(appointmentId)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="Cancel" />
                            <img onClick={() => completeAppointment(appointmentId)} className='w-10 cursor-pointer' src={assets.tick_icon} alt="Complete" />
                          </div>
                  }
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard
