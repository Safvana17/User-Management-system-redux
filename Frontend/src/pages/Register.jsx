import React, { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'
import {toast} from 'react-toastify'
import Spinner from '../components/Spinner'
import { register, reset } from '../redux/slices/authSlice'

const Login = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const { name, email, password, confirmPassword } = formData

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
      navigate('/')
    }

    dispatch(reset())
  }, [user, isError, isSuccess, message, navigate, dispatch])


  const onSubmit = (e) => {
    e.preventDefault()

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    
    if(password !== confirmPassword){
      toast.error('Password donot match')
      return
    }

    if(!passwordRegex.test(password)){
      toast.error('Please provide a strong password')
      return
    }

    const testName = /^[A-Za-z][A-Za-z\s-]{1,}$/ 

    if(name.trim() === "" || !testName.test(name)){
      toast.error('Please provide valid name')
      return
    }
    const userData = {
        name,
        email,
        password
    }
      dispatch(register(userData))
    
  }

  if(isLoading){
    return <Spinner />
  }
  return (
    <div className='flex justify-center items-center min-h-[80vh]'>
      <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-md'>
        <h1 className='text-center text-2xl font-bold'>Register</h1>
        <form onSubmit={onSubmit}>
          <div className='mb-5'>
            <label htmlFor="name" className='text-sm font-bold text-gray-600 mb-2 block'>Name</label>
            <input 
            className='w-full bg-gray-400 border text-white placeholder-white border-gray-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-300'
            type="text"
            placeholder='Enter your name'
            value={name}
            name='name'
            id='name'
            onChange={onChange} 
            required
            />
          </div>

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

          <div className='mb-5'>
            <label htmlFor="confirmPassword" className='text-sm font-bold text-gray-600 mb-2 block'>Confirm Password</label>
            <input 
            className='w-full bg-gray-400 border text-white placeholder-white border-gray-700 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-300'
            type="password"
            placeholder='Enter your password'
            value={confirmPassword}
            name='confirmPassword'
            id='confirmPassword'
            onChange={onChange} 
            required
            />
          </div>

          <button className='w-full border rounded-lg px-2 py-3 bg-black text-white font-bold text-lg hover:bg-gray-800 cursor-pointer' >Register</button>

        </form>
      </div>
    </div>
  )
}

export default Login
