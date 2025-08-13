import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const MyAppointment = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext)

  const [appointments, setAppointments] = useState([])
  const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('_')
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
  }
  const navigate = useNavigate()

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
      console.log("data : ", data)

      if (data.success) {
        setAppointments(data.appointments.reverse())
        console.log(data.appointments)
      }
    }
    catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })
      if (data.success) {
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      }
      else {
        toast.error(data.message)
      }
    }
    catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  //   const appointmentRazorpay = async (appointmentId) => {
  // try{
  // const {data} = await axios.post(backendUrl + '/api/user/payment-razorpay', {appointmentId}, {headers:{token}})

  // if(data.success){
  //   console.log
  // }
  // }
  // catch(error){

  // }
  //   }

  useEffect(() => {
    if (token) {
      getUserAppointments()
    }
  }, [token, navigate])

  return (
    <div className="py-8 px-4 sm:px-8">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">My Appointments</h2>

      <div className="flex flex-col gap-6">
        {appointments.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 shadow-md bg-white hover:shadow-lg transition-shadow flex flex-col md:flex-row justify-between gap-4"
          >
            {/* Doctor Info */}
            <div className="flex flex-col sm:flex-row items-center gap-4 flex-1">
              <img
                src={item.docData.image}
                alt={item.docData.name}
                className="w-24 h-24 rounded-full object-cover border"
              />
              <div className="text-center sm:text-left">
                <p className="text-lg font-semibold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-600">{item.docData.speciality}</p>
                <div className="text-gray-700 mt-2">
                  <p className="font-semibold">Address:</p>
                  <p>{item.docData.address.line1}</p>
                  <p>{item.docData.address.line2}</p>
                  <p className="mt-1">
                    <span className="font-semibold">Date & Time:</span> {slotDateFormat}| {item.slotTime}
                  </p>
                </div>
                <div></div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 md:items-end items-center">
              {!item.cancelled && <button onClick={() => appointmentRazorpay(item._id)} className="border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition">
                Pay Online
              </button>}
              {!item.cancelled && <button onClick={() => cancelAppointment(item._id)} className="border border-red-500 text-red-500 px-4 py-2 rounded hover:bg-red-500 hover:text-white transition">
                Cancel Appointment
              </button>}
              {item.cancelled && <button className=' sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment cancelled</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointment
