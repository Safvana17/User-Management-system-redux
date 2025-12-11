import axios from 'axios'
const API_URI = 'http://localhost:4000/api/'
// axios.defaults.withCredentials = true;

const API = axios.create({
    baseURL: "http://localhost:4000/api/",
    withCredentials: true
})

const authHeader = (token) => ({
    headers: {
        Authorization: `Bearer ${token}`
    }
})


const getUserProfile = async( token) => {
    const response = await API.get("admin/profile", authHeader(token))
    return response.data
}

const createUser = async(userData, token) => {
    const response = await API.post("admin/createuser", userData,authHeader(token))
    return response.data   
}

const updateProfile = async({id, userData}, token) => {
    
    const response = await API.put(`admin/updateprofile/${id}`, userData, authHeader(token))
    return response.data
}

const deleteUser = async(id, token) => {

    const response = await API.delete(`admin/delete/${id}`, authHeader(token))
    return response.data   
}
const toggleUser = async(id, token) => {

    const response = await API.patch(`admin/toggle/${id}`,{}, authHeader(token))
    return response.data   
}

const getUsers = async (token) => {
  const response = await API.get("admin/users", authHeader(token))
  return response.data
}


const AdminService = {
    getUsers,
    getUserProfile,
    updateProfile,
    deleteUser,
    toggleUser,
    createUser
}

export default AdminService