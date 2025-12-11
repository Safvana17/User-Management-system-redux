import React, { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'
import { adminLogin, reset } from '../../redux/slices/authSlice'
import {toast} from 'react-toastify'
import Spinner from '../../components/Spinner'

const AdminLogin = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const { email, password } = formData

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const {user, isLoading, isError, isSuccess, message} = useSelector((state) => state.auth)

  useEffect(() => {

    if(isError){
      toast.error(message)
    }

    if(isSuccess || user){
      navigate('/admin/dashboard')
    }

    dispatch(reset())
  }, [user, isError, isSuccess, message, navigate, dispatch])


  const onSubmit = (e) => {
    e.preventDefault()

    const userData = {
      email,
      password
    }

    dispatch(adminLogin(userData))
  }

  if(isLoading){
    return <Spinner />
  }
  return (
    <div className='flex justify-center items-center min-h-[80vh]'>
      <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-md'>
        <h1 className='text-center text-2xl font-bold'>Admin Login</h1>
        <form onSubmit={onSubmit}>
          <div className='mb-5'>
            <label htmlFor="email" className='text-sm font-bold text-gray-600 mb-2 block'>Email</label>
            <input 
            className='w-full bg-gray-400 border text-white placeholder-white border-gray-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-300'
            type="email"
            placeholder='Enter your email'
            value={email}
            name='email'
            id='email'
            onChange={onChange} 
            required
            />
          </div>

          <div className='mb-5'>
            <label htmlFor="email" className='text-sm font-bold text-gray-600 mb-2 block'>Password</label>
            <input 
            className='w-full bg-gray-400 border text-white placeholder-white border-gray-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-300'
            type="password"
            placeholder='Enter your password'
            value={password}
            name='password'
            id='password'
            onChange={onChange} 
            required
            />
          </div>

          <button className='w-full border rounded-lg px-2 py-3 bg-black text-white font-bold text-lg hover:bg-gray-800 cursor-pointer' >Login as Admin</button>

        </form>
      </div>
    </div>
  )
}

export default AdminLogin
