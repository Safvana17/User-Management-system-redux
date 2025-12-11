import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { createUserProfile, deleteUserProfile, getUsers, reset, toggleUserProfile, updateProfile } from '../../redux/slices/adminSlice'
import Spinner from '../../components/Spinner'
import UserModal from './UserModal'

const AdminDashboard = () => {

  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [modalMode, setModalMode] = useState('create')
  const dispatch = useDispatch()
  const {users, isLoading, isSuccess, isError, message} = useSelector((state) => state.admin)

  useEffect(() => {
    dispatch(getUsers())
  }, [dispatch])

  useEffect(() => {
    if(isError){
      toast.error(message)
      dispatch(reset())
    }

    if(isSuccess && message){
      toast.success(message)
      dispatch(reset())
    }

  }, [isError, isSuccess,message, dispatch])

  const openCreateModal = () => {
    setCurrentUser(null)
    setModalMode("create")
    setIsModalOpen(true)
  }

  const openEditModal = (user) => {
    setCurrentUser(user)
    setModalMode("edit")
    setIsModalOpen(true)
  }

  const handleCreateUser = async(userData) => {
      try {
        await dispatch(createUserProfile(userData)).unwrap()
        toast.success('User created successfully')
        setIsModalOpen(false)
      } catch (error) {
        toast.error(error)
      }
  }

  const handleUpdateUser = (userData) => {
    dispatch(updateProfile({id: currentUser._id,userData}))
    setIsModalOpen(false)
  }

  const handleDeleteUser = (id) => {
    if(window.confirm("Are you sure want to delete this user? ")){
      dispatch(deleteUserProfile(id))
    }
  }

  const handleToggleUser = (id) => {
    dispatch(toggleUserProfile(id))
  }

  const filteredUsers = (users || [] ).filter((user) => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

// PAGINATION
const [currentPage, setCurrentPage] = useState(1);
const usersPerPage = 5;

const indexOfLastUser = currentPage * usersPerPage;
const indexOfFirstUser = indexOfLastUser - usersPerPage;
const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  if(isLoading){
    return <Spinner />
  }
  return (
    <div className='max-w-6xl mx-auto p-6'>
      <h1 className='text-3xl font-bold mb-6'>Admin Dashboard</h1>

      <div className='bg-white p-6 rounded-lg shadow-md mb-6'>
        <div className='flex flex-col md:flex-row justify-between items-center mb-6'>
          <h2 className='text-2xl font-semibold mb-4 md:mb-0'>User Management</h2>
          <button 
            onClick={openCreateModal} 
            className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50">
            Add New User
          </button>
        </div>

        <div className='mb-6'>
          <input type="text"
            placeholder='Search users by name or email...'
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className='overflow-x-auto'>
          <table className='min-w-full bg-white'>
            <thead>
              <tr className="bg-gray-100 text-gray-700 uppercase text-sm leading-normal">
                <th className="py-3 px-6 text-left">Name</th>
                <th className="py-3 px-6 text-left">Email</th>
                <th className="py-3 px-6 text-left">Status</th>
                <th className="py-3 px-6 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className='text-gray-600 text-sm'>
               {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr key={user._id} className='border-gray-200 hover:bg-gray-50'>
                    <td className='py-3 px-6 text-left'>{user.name}</td>
                    <td className='py-3 px-6 text-left'>{user.email}</td>
                    <td className={`py-3 px-6 text-left ${user.isBlocked ? 'text-red-700' : 'text-green-700'}`}>{user.isBlocked ? "Blocked" : "Active"}</td>
                    <td className='py-3 px-6 text-center'>
                      <div className='flex justify-center space-x-2'>
                        <button onClick={() => openEditModal(user)} className="bg-gray-500 text-white py-1 px-3 rounded-md hover:bg-gray-600 text-xs">Edit</button>
                        <button onClick={() => handleDeleteUser(user._id)} className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 text-xs">Delete</button>
                        <button onClick={() => handleToggleUser(user._id)} className={`${user.isBlocked ? 'bg-green-400 hover:bg-green-700' : 'bg-blue-500 hover:bg-blue-700'} text-white py-1 px-3 rounded-md text-xs`}>{user.isBlocked ? "Unblock" : "Block"}</button>
                      </div>
                    </td>
                  </tr>
                ))
               ) : (
                <tr>
                  <td colSpan={4} className='py-6 text-center'>No users found</td>
                </tr>
               )}
            </tbody>
          </table>
        </div>
      </div>

      {/* pagination */}

  <div className="flex justify-center mt-4 space-x-2">
  <button
    disabled={currentPage === 1}
    onClick={() => setCurrentPage((prev) => prev - 1)}
    className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
  >
    Previous
  </button>

  {[...Array(totalPages)].map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentPage(index + 1)}
      className={`px-4 py-2 rounded 
        ${currentPage === index + 1 ? "bg-blue-500 text-white" : "bg-gray-200"}`}
    >
      {index + 1}
    </button>
  ))}

  <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage((prev) => prev + 1)}
    className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
  >
    Next
  </button>
</div>

       {isModalOpen && (
        <UserModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={modalMode === "create" ? handleCreateUser : handleUpdateUser}
          user={currentUser}
          mode={modalMode}
        />
       )}
    </div>
  )
}

export default AdminDashboard
