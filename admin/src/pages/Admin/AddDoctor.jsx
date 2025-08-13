import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General Physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!docImg) {
        return toast.error("Image not selected");
      }

      const formData = new FormData();
      formData.append('image', docImg);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('password', password);
      formData.append('experience', experience);
      formData.append('fees', fees);
      formData.append('about', about);
      formData.append('speciality', speciality);
      formData.append('degree', degree);
      formData.append('address', JSON.stringify({ line1: address1, line2: address2 }));

      const { data } = await axios.post(
        backendUrl + '/api/admin/add-doctor',
        formData,
        { headers: { atoken: aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setDocImg(null);
        setName('');
        setPassword('');
        setEmail('');
        setAddress1('');
        setAddress2('');
        setDegree('');
        setAbout('');
        setFees('');
        setExperience('1 year');
        setSpeciality('General Physician');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    }
  };

  // ...rest of your JSX form (unchanged)...

 return (

    <form onSubmit={onSubmitHandler} className="m-5 w-full"
    >

      <p className="mb-6 text-2xl font-semibold text-gray-800">Add Doctor</p>
      <div >
        <div className="flex flex-col items-center justify-center border border-dashed border-gray-300 rounded-md p-6 mb-8 cursor-pointer hover:bg-gray-50 w-48">
          <label htmlFor="doc-img" className="flex flex-col items-center cursor-pointer">
            <img className="w-16 bg-gray-100 rounded-full cursor-pointer"   src={ docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e)=>setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
          <p>Upload doctor <br /> picture</p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          <div className="w-full lg:fle-1 flex flex flex-col gap-4">

            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor name</p>
              <input onChange={(e)=> setName(e.target.value)} value={name} className="border rounded px-3 py-2" type="text" name="" id="" placeholder="name" required />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor Email </p>
              <input onChange={(e)=> setEmail(e.target.value)} value={email}  className="border rounded px-3 py-2" type="email" name="" id="" placeholder="email" required />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor password </p>
              <input onChange={(e)=> setPassword(e.target.value)} value={password}  className="border rounded px-3 py-2" type="password" name="" id="" placeholder="password" required />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Experience</p>
              <select  onChange={(e)=> setExperience(e.target.value)} value={experience}  className="border rounded px-3 py-2" name="" id="">
                <option value="1 year">1 Year</option>
                <option value="2 year">2 Year</option>
                <option value="3 year">3 Year</option>
                <option value="4 year">4 Year</option>
                <option value="5 year">5 Year</option>
                <option value="6 year">6 Year</option>
                <option value="7 year">7 Year</option>
                <option value="8 year">8 Year</option>
              </select>
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Fees</p>
              <input onChange={(e)=> setFees(e.target.value)} value={fees}  className="border rounded px-3 py-2" type="number" name="" id="" placeholder="fees" required />
            </div>
          </div>

          <div className="w-full lg-full-1 flex flex-col gap-4">

            <div className="flex-1 flex flex-col gap-1">
              <p>Specilaity</p>
              <select onChange={(e)=> setSpeciality(e.target.value)} value={speciality} className="border rounded px-3 py-2" name="" id="">
                <option value="General Physician">General Physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>

              </select>
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Education</p>
              <input onChange={(e)=> setDegree(e.target.value)} value={degree}  className="border rounded px-3 py-2" type="text" placeholder="education" required />

            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Address</p>
              <input onChange={(e)=> setAddress1(e.target.value)} value={address1}  className="border rounded px-3 py-2" type="text" placeholder="address 1" required />
              <input onChange={(e)=> setAddress2(e.target.value)} value={address2}  className="border rounded px-3 py-2" type="text" placeholder="address 2" required />
            </div>
          </div>
        </div>


        <div>
          <p className="mt-4 mb-2">About Doctor</p>
          <textarea  onChange={(e)=> setAbout(e.target.value)} value={about}  className="w-full px-4 pt-2 border rounded" placeholder="write something about "></textarea>
        </div>

        <button
          type="submit"
          className="mt-8 w-full md:w-32 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
        >
          Add Doctor
        </button>

      </div>
    </form>

  );
}



export default AddDoctor
