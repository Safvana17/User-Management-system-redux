import axios from 'axios'
const API_URI = 'http://localhost:4000/api/'

const getUserProfile = async( token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
    const response = await axios.get(API_URI+ "user/profile", config)
    return response.data
}

const updateProfile = async(userData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
    
    const response = await axios.post(API_URI + "user/updateprofile", userData, config)
    return response.data
}

const updateProfileImage = async(userData, token) => {
    const config = {
        headers: {
            "Content-type": "multipart/form-data",
            Authorization: `Bearer ${token}`
        }
    }

    const response = await axios.post(API_URI + "user/updateprofileimage", userData, config)
    return response.data   
}

const userService = {
    getUserProfile,
    updateProfile,
    updateProfileImage
}

export default userService