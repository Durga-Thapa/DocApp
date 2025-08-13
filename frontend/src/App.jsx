import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Doctor from './pages/Doctor'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/myProfile'
import MyAppointment from './pages/MyAppointment'
import './index.css'
import Footer from './components/Footer'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DocterSewa from './doctersewa'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer />
      {/* <Navbar /> */}
      
        <Routes>
          <Route path='/' element={<DocterSewa />}>

            <Route index element={<Home />} />
            <Route path='doctors' element={<Doctor />} />
            <Route path='doctors/:speciality?' element={<Doctor />} />
            <Route path='login' element={<Login />} />
            <Route path='about' element={<About />} />
            <Route path='contact' element={<Contact />} />
            <Route path='my-profile' element={<MyProfile />} />
            <Route path='my-appointments' element={<MyAppointment />} />
            <Route path='appointment/:docId' element={<Appointment />} />
          </Route>

        </Routes>
      
      {/* <Footer /> */}
    </div>
  )
}

export default App
