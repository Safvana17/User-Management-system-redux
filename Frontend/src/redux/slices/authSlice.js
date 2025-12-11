import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import authService from '../../services/AuthService'
import { toast } from 'react-toastify'

const user = JSON.parse(localStorage.getItem("user"))

const initialState = {
    user: user || null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}

export const register = createAsyncThunk('auth/register', async(userData, thunkAPI) => {
    try {
        return await authService.registerUser(userData)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const adminLogin = createAsyncThunk('auth/adminLogin', async(userData, thunkAPI) => {
    try {
        return await authService.adminLogin(userData)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const login = createAsyncThunk('auth/login', async(userData, thunkAPI) => {
    try {
        return await authService.loginUser(userData)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const logout = createAsyncThunk('auth/logout', async() => {
   authService.logout()
})


export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false
            state.isSuccess = false
            state.isError = false
            state.message = ""
        },
    },
    extraReducers: (builder)=> {
      builder
        .addCase(register.pending, (state) => {
            state.isLoading = true
        })
        .addCase(register.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.user = action.payload
        })
        .addCase(register.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
            state.user = null

            if (action.payload === "Your account has been blocked by admin") {
                toast.error("You are blocked by admin");
            } else {
                toast.error(action.payload);
            }
        })
        .addCase(login.pending, (state) => {
            state.isLoading = true
        })
        .addCase(login.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.user = action.payload
        })
        .addCase(login.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
            state.user = null
        })
        .addCase(adminLogin.pending, (state) => {
            state.isLoading = true
        })
        .addCase(adminLogin.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.user = action.payload
        })
        .addCase(adminLogin.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
            state.user = null
        })
        .addCase(logout.fulfilled, (state) => {
            state.user = null
        })
    }
    
})

export const {reset} = authSlice.actions
export default authSlice.reducer