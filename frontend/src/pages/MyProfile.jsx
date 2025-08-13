import React, { useContext, useState } from 'react'

import { AppContext } from '../context/AppContext'
import {assets } from '../assets/assets'
import axios from 'axios'

const MyProfile = () => {

  const { userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)


  const [isEdit, setIsEdit] = useState(false)

  const [image, setImage] = useState(false)

  const updateUserProfileData = async () => {
try {
      const formData = new FormData()
      formData.append('name', userData.name)
      formData.append('phone', userData.phone)
      formData.append('address', JSON.stringify(userData.address))
      formData.append('gender', userData.gender)
      formData.append('dob', userData.dob)

      image && formData.append('image', image)
      const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })
      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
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

  
  

  return userData && (
    <div className="max-w-lg flex flex-col gap-2 text-sm">



      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-start gap-8">
        {
          isEdit
            ? <label htmlFor="image">
              <div className='inline-block relative cursor-pointer'>
                <img className='w-36 rounded opacity-75' src= {image ? URL.createObjectURL(image): userData.image} alt="" />
                <img className='w-10 absolute bottom-12 right-12' src= {image ? '': assets.upload_icon } alt="" />
              </div>
              <input onChange={()=>setImage(e.target.files[0])} type="file"  id="image" hidden />
            </label>
            : <img src={userData.image} alt="Profile" className="w-32 h-32 rounded-full object-cover border shadow-md" />
        }


        {
          isEdit
            ?
            <input
              type="text"
              value={userData.name}
              onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
              className="border px-3 py-2 rounded-md w-full"
            />
            : (
              <h2 className="text-xl font-semibold text-gray-800">{userData.name}</h2>
            )}

      </div>

      <hr className="my-6" />

      {/* Contact Info */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">CONTACT INFORMATION</h3>
        <p className="text-sm text-gray-600 mb-1">Email: {userData.email}</p>

        <div className="mb-3">
          <p className="text-sm text-gray-600">Phone:</p>
          {isEdit ? (
            <input
              type="text"
              value={userData.phone}
              onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
              className="border px-3 py-2 rounded-md w-full"
            />
          ) : (
            <p className="text-sm text-gray-700">{userData.phone}</p>
          )}
        </div>

        <div>
          <p className="text-sm text-gray-600">Address:</p>
          {isEdit ? (
            <>
              <input
                type="text"
                value={userData.address.line1}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                className="border px-3 py-2 rounded-md w-full"
              />
              <input
                type="text"
                value={userData.address.line2}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                className="border px-3 py-2 rounded-md w-full"
              />
            </>
          ) : (
            <>
              <p className="text-sm text-gray-700">{userData.address.line1}</p>
              <p className="text-sm text-gray-700">{userData.address.line2}</p>
            </>
          )}
        </div>
      </div>

      {/* Basic Info */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">BASIC INFORMATION</h3>

        <div className="mb-3">
          <p className="text-sm text-gray-600">Gender:</p>
          {isEdit ? (
            <select
              value={userData.gender}
              onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
              className="border px-3 py-2 rounded-md w-full"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className="text-sm text-gray-700">{userData.gender}</p>
          )}
        </div>

        <div>
          <p className="text-sm text-gray-600">Birthday:</p>
          {isEdit ? (
            <input
              type="date"
              value={userData.dob}
              onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
              className="border px-3 py-2 rounded-md w-full"
            />
          ) : (
            <p className="text-sm text-gray-700">{userData.dob}</p>
          )}
        </div>
      </div>

      {/* Button */}
      <div className="mt-6">
        {
          isEdit
          ? <button className="px-6 py-2 rounded-full border border-primary bg-primary text-white shadow-md transition-all duration-300 hover:bg-white hover:text-primary"  onClick={updateUserProfileData}>Save information</button>
          : <button className="px-6 py-2 rounded-full border border-primary bg-primary text-white shadow-md transition-all duration-300 hover:bg-white hover:text-primary"  onClick={() => setIsEdit(true)}>Edit</button>
        }
       
      </div>
    </div>
  )
}

export default MyProfile
