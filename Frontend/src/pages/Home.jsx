import React from 'react'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Home = () => {

  const { user } = useSelector((state) => state.auth)
  // const { currentUser, isLoading} = useSelector((state) => state.user)
  return (
    <div className='max-w-4xl mx-auto p-6'>
      {user?.profileImage && (
        <div className='flex justify-center mb-4'>
           <img src={`http://localhost:4000/${user.profileImage}`}  alt="profile" 
           className='w-24 h-24 rounded-full object-cover border-2 border-gray-300 shadow'/>
        </div>
      )}
      <h1 className='text-center font-bold text-3xl mb-6'>Welcome, {user?.name || user?.email ||"User"}</h1>
      {user.isAdmin ? (
        <p className='text-gray-500 text-center mb-4 font-semibold text-lg'>Manage users, monitor activity, and stay in control of your platform from your dashboard</p>
      ): (
        <p className='text-gray-500 text-center mb-4 font-semibold text-lg'>Manage your profile, explore features, and stay updated with your account.</p>
      )}
      <div className='flex flex-col md:flex-row gap-4 mt-6 items-center justify-center'>
        {user.isAdmin ? (
          <Link to={'/admin/dashboard'} className='bg-gray-700 font-bold text-white py-2 px-4 rounded-md hover:bg-black text-center'>Go To Dashboard</Link>
        ):(
          <Link to={'/profile'} className='bg-gray-700 font-bold text-white py-2 px-4 rounded-md hover:bg-black text-center'>View Profile</Link>
        )}
      </div>
    </div>
  )
}

export default Home
