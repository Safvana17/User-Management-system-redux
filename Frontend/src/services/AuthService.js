import axios from 'axios'

const API_URI = 'http://localhost:4000/api/'

const registerUser = async(userData) => {
    const response = await axios.post(API_URI + "user/register", userData)

    if(response.data){
        localStorage.setItem("user", JSON.stringify(response.data))
    }

    return response.data
}

const loginUser = async(userData) => {
    const response = await axios.post(API_URI + "user/login", userData)

    if(response.data){
        localStorage.setItem("user", JSON.stringify(response.data))
    }

    return response.data
}

const adminLogin = async(userData) => {
    const response = await axios.post(API_URI + "user/login", userData)
    if(response.data){
        localStorage.setItem("user", JSON.stringify({...response.data, isAdmin: true}))
    }

    return {
        ...response.data,
        isAdmin: true
    }
}

const logout = async() => {
    localStorage.removeItem("user")
}

const authService = {
    registerUser,
    loginUser,
    adminLogin,
    logout
}

export default authService