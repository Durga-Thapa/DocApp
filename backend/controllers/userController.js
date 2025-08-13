import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { v2 as cloudinary } from 'cloudinary'

import userModel from '../models/userModel.js'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'

// Helper: get userId from request (assuming auth middleware sets req.user)
const getUserIdFromReq = (req) => {
  return req.user?.id || req.body.userId
}

// API to register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !password || !email) {
      return res.json({ success: false, message: 'Missing details' })
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: 'Enter a valid email' })
    }

    if (password.length < 8) {
      return res.json({ success: false, message: 'Password must be at least 8 characters' })
    }
    // hasing user password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const userData = {
      name,
      email,
      password: hashedPassword
    }

    const newUser = new userModel(userData)
    const user = await newUser.save()

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

    res.json({ success: true, token })
  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

// API for user login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    // if (!email || !password) {
    //   return res.json({ success: false, message: 'Email and password are required' })
    // }

    const user = await userModel.findOne({ email })
    if (!user) {
      return res.json({ success: false, message: 'User does not exist' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
      res.json({ success: true, token })
    }
    else {
      return res.json({ success: false, message: 'Invalid credentials' })
    }


  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

// API to get user profile data
const getProfile = async (req, res) => {
  try {
    const userId = getUserIdFromReq(req)
    if (!userId) {
      return res.json({ success: false, message: 'Unauthorized' })
    }
    const userData = await userModel.findById(userId).select('-password')
    if (!userData) {
      return res.json({ success: false, message: 'User not found' })
    }
    res.json({ success: true, userData })
  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

// API to update user profile
const updateProfile = async (req, res) => {
  try {
    const userId = getUserIdFromReq(req)
    if (!userId) {
      return res.json({ success: false, message: 'Unauthorized' })
    }

    const { name, phone, address, dob, gender } = req.body
    const imageFile = req.file

    if (!name || !phone || !dob || !gender) {
      return res.json({ success: false, message: 'Missing required fields' })
    }

    let parsedAddress = {}
    try {
      parsedAddress = typeof address === 'string' ? JSON.parse(address) : address
    } catch {
      return res.json({ success: false, message: 'Invalid address format' })
    }

    const updateData = { name, phone, address: parsedAddress, dob, gender }

    if (imageFile) {
      const uploadResult = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' })
      updateData.image = uploadResult.secure_url
    }

    await userModel.findByIdAndUpdate(userId, updateData)

    res.json({ success: true, message: 'Profile updated' })
  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

// API to book appointment
const bookAppointment = async (req, res) => {
  try {
    const userId = getUserIdFromReq(req)
    if (!userId) {
      return res.json({ success: false, message: 'Unauthorized' })
    }

    const { docId, slotDate, slotTime } = req.body
    if (!docId || !slotDate || !slotTime) {
      return res.json({ success: false, message: 'Missing appointment details' })
    }

    const docData = await doctorModel.findById(docId).select('-password')
    if (!docData) {
      return res.json({ success: false, message: 'Doctor not found' })
    }

    if (!docData.available) {
      return res.json({ success: false, message: 'Doctor not available' })
    }

    let slots_booked = docData.slots_booked || {}

    if (slots_booked[slotDate]?.includes(slotTime)) {
      return res.json({ success: false, message: 'Slot not available' })
    }

    if (slots_booked[slotDate]) {
      slots_booked[slotDate].push(slotTime)
    } else {
      slots_booked[slotDate] = [slotTime]
    }

    const userData = await userModel.findById(userId).select('-password')

    const appointmentData = {
      userId,
      docId,
      userData,
      docData: { ...docData.toObject(), slots_booked: undefined },
      amount: docData.fees || 0,
      slotTime,
      slotDate,
      date: Date.now(),
    }

    const newAppointment = new appointmentModel(appointmentData)
    await newAppointment.save()

    await doctorModel.findByIdAndUpdate(docId, { slots_booked })

    res.json({ success: true, message: 'Appointment booked' })
  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

// API to list user appointments
const listAppointment = async (req, res) => {
  try {
    const userId = getUserIdFromReq(req)
    if (!userId) {
      return res.json({ success: false, message: 'Unauthorized' })
    }

    const appointments = await appointmentModel.find({ userId }).sort({ date: -1 })
    res.json({ success: true, appointments })
  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

// API to cancel appointment
const cancelAppointment = async (req, res) => {
  try {
    const userId = getUserIdFromReq(req)
    if (!userId) {
      return res.json({ success: false, message: 'Unauthorized' })
    }

    const { appointmentId } = req.body
    if (!appointmentId) {
      return res.json({ success: false, message: 'Appointment ID required' })
    }

    const appointmentData = await appointmentModel.findById(appointmentId)
    if (!appointmentData) {
      return res.json({ success: false, message: 'Appointment not found' })
    }

    if (appointmentData.userId.toString() !== userId.toString()) {
      return res.json({ success: false, message: 'Unauthorized action' })
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

    const { docId, slotDate, slotTime } = appointmentData
    const doctorData = await doctorModel.findById(docId)
    let slots_booked = doctorData.slots_booked || {}

    if (slots_booked[slotDate]) {
      slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)
    }

    await doctorModel.findByIdAndUpdate(docId, { slots_booked })

    res.json({ success: true, message: 'Appointment cancelled' })
  } catch (error) {
    console.error(error)
    res.json({ success: false, message: error.message })
  }
}

export {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment
}
