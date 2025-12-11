"use client"

import { useState, useEffect } from "react"
import {toast} from 'react-toastify'

function UserModal({ isOpen, onClose, onSubmit, user, mode }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        password: "",
        confirmPassword: "",
      })
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      })
    }
  }, [user])

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }))
  }

  const onSubmitForm = (e) => {
    e.preventDefault()

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match")
      return
    }
    if(mode === "create" && !passwordRegex.test(formData.password)){
      toast.error('Please provide strong password')
      return
    }
    
    if(mode === "edit" && formData.password !== ""){
      if(!passwordRegex.test(formData.password)){
        toast.error("Please provide strong password.")
        return
      }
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
    // Only include password if it's provided or if creating a new user
    const userData = {
      name: formData.name,
      email: formData.email,
      ...(formData.password || mode === "create" ? { password: formData.password } : {}),
    }

    onSubmit(userData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4">{mode === "create" ? "Add New User" : "Edit User"}</h2>
        <form onSubmit={onSubmitForm}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="name"
              name="name"
              value={formData.name}
              onChange={onChange}
              placeholder="Enter name"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="Enter email"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="password"
              name="password"
              value={formData.password}
              onChange={onChange}
              placeholder={mode === "create" ? "Enter password" : "Leave blank to keep current password"}
              required={mode === "create"}
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={onChange}
              placeholder="Confirm password"
              required={mode === "create" || formData.password !== ""}
            />
          </div>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              {mode === "create" ? "Create" : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserModal
