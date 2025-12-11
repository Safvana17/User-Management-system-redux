import React, { useEffect, useState, useRef } from 'react'
import userIcon from '../assets/user.png'
import {toast} from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'

import { getUserProfile, updateProfileImage, reset, updateProfile } from '../redux/slices/userSlice'
import Spinner from '../components/Spinner'

const UserProfile = () => {

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const dispatch = useDispatch()
  const {currentUser, isLoading, isError, isSuccess, message} = useSelector((state) => state.user)
  
  useEffect(() => {
    dispatch(getUserProfile())
  }, [dispatch])

  useEffect(() => {
    if(currentUser){
      console.log(currentUser.name)
      setFormData({
        name: currentUser.name || "",
        email: currentUser.email || "",
        password: "",
        confirmPassword: ""
      })

      if(currentUser.profileImage){
        setPreview(`http://localhost:4000/${currentUser.profileImage}`)
      }
    }
  }, [currentUser])

  useEffect(() => {
  if (currentUser) {
    const saved = JSON.parse(localStorage.getItem("user")) || {};
    localStorage.setItem(
      "user",
      JSON.stringify({ ...saved, profileImage: currentUser.profileImage })
    );
  }
}, [currentUser]);


  useEffect(() => {
    if(isError){
      toast.error(message)
      dispatch(reset())
    }

    if(isSuccess){
      toast.success('Profile updated successfully')
      dispatch(reset())
    }

  }, [isError, isSuccess, message, dispatch])

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name] : e.target.value
    }))
  }

  const onImageChange = (e) => {
    if(e.target.files && e.target.files[0]) {
      setImage(e.target.files[0])
      setPreview(URL.createObjectURL(e.target.files[0]))
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()

    if(formData.password !== formData.confirmPassword){
      toast.error('Password do not match')
      return
    }

     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
     if(formData.password && !passwordRegex.test(formData.password)){
      toast.error("Please provide strong password")
      return
     }

    if(formData.name.trim() === ""){
      toast.error('Name cannot be empty')
      return
    }

    const testName = /^[A-Za-z][A-Za-z\s-]{1,}$/ 
    if(!testName.test(formData.name)){
      toast.error('Please enter valid user name')
      return
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      ...(formData.password && {password: formData.password})
    }
    dispatch(updateProfile(userData))
  }


  const onUploadImage = (e) => {
    e.preventDefault()

    if(!image){
      toast.error('Please select an image')
      return
    }

    const formData = new FormData()
    formData.append("image", image)

    dispatch(updateProfileImage(formData))
  }

  if(isLoading){
    return <Spinner />
  }

  return (
    <div className='max-w-4xl mx-auto p-6'>
      <h1 className='text-center text-3xl font-bold'>My Profile</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='md:col-span-1'>
          <div className='bg-white p-6 rounded-lg shadow-md'>
             <div className='flex flex-col items-center'>
              <div className='w-32 h-32 rounded-full overflow-hidden bg-gray-200 mb-4'>
                {preview ? (
                  <img 
                    src={preview || "/placeholder.svg"}
                    alt='profile preview'
                    className='w-full h-full object-cover'
                  />
                ): (
                 <img src={userIcon} alt="profile" className='w-full h-full object-cover' />
                )}
              </div>

              <form onSubmit={onUploadImage}>
                <input type="file" name="image" id="image" onChange={onImageChange} accept='image/*'
                   className='w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-200 file:text-gray-400 hover:file:bg-gray-500 hover:file:text-white' />
              
                <button type='submit'
                  className='w-full bg-gray-500 text-white font-bold py-2 px-4 rounded-md hover:bg-black focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50'>
                  Upload Image</button>
              </form>
             </div>
          </div>
        </div>
        <div className='md:col-span-2'>
          <div className='bg-white p-6 rounded-lg shadow-md'>
            <h2 className='text-xl font-semibold mb-4'>Profile Information</h2>
            <form onSubmit={onSubmit}>
              <div className='mb-4'>
                <label htmlFor="name" className='block text-gray-700 text-sm font-bold mb-2'>Name</label>
                <input type="text"
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={onChange}
                  placeholder='Enter your name'
                />
              </div>

              <div className='mb-4'>
                <label htmlFor="email" className='block text-gray-700 text-sm font-bold mb-2'>Email</label>
                <input type="email"
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={onChange}
                  placeholder='Enter your email'
                />
              </div>

              <div className='mb-4'>
                <label htmlFor="password" className='block text-gray-700 text-sm font-bold mb-2'>Password</label>
                <input type="password"
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  id='password'
                  name='password'
                  value={formData.password}
                  onChange={onChange}
                  placeholder='Enter your new password'
                />
              </div>

              <div className='mb-4'>
                <label htmlFor="confirmPassword" className='block text-gray-700 text-sm font-bold mb-2'>Confirm Password</label>
                <input type="password"
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  id='confirmPassword'
                  name='confirmPassword'
                  value={formData.confirmPassword}
                  onChange={onChange}
                  placeholder='confirm new Password'
                />
              </div>

              <button type='submit'
                className="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Update Profile
              </button>
            </form>
          </div>

        </div>

      </div>
      
    </div>
  )
}

export default UserProfile
