import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {Link, useNavigate } from 'react-router-dom'
import { logout } from '../redux/slices/authSlice'

const Navbar = () => {

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {user} = useSelector(state => state.auth)

  const HandleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }
  return (
    <nav className='bg-black h-16 flex items-center px-6'>
      <div className='container mx-auto flex justify-between items-center text-white'>
        <h1 className='text-2xl font-bold text-white'>User Management App</h1>
        <div className='flex space-x-4 items-center'>
          { user ? 
            (
              <>
              <Link to={'/'} className='font-bold text-m hover:text-gray-600'>Home</Link>
                {user.isAdmin ? 
                (
                  <Link to={'/admin/dashboard'} className='font-bold text-m hover:text-gray-600'>Dashboard</Link>
                ) : (
                  <>
                      {/* <Link to={'/'} className='font-bold text-m hover:text-gray-600'>Home</Link> */}
                      <Link to={'/profile'} className='font-bold text-m hover:text-gray-600'>Profile</Link>
                  </>
                )
                }
                {/* <button onClick={HandleLogout} className='border p-1 rounded-lg bg-white text-black font-bold text-m hover:bg-black hover:text-white cursor-pointer'>Logout</button> */}
                <button
                  onClick={HandleLogout}
                  className="px-4 py-2 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition duration-200"
                >
                  Logout
                </button>

              </>
            ) : (
              <>
                <Link to={'/login'} className='font-bold text-m hover:text-gray-600'>Login</Link>
                <Link to={'/register'} className='font-bold text-m hover:text-gray-600'>Register</Link>
                <Link to={'/admin/login'} className='font-bold text-m hover:text-gray-600'>Admin</Link>
              </>
            )
          }
        </div>
      </div>
    </nav>
  )
}

export default Navbar
