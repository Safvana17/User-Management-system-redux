import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import UserService from '../../services/UserService'


const initialState = {
    currentUser: null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}

export const getUserProfile = createAsyncThunk('user/getUserProfile', async(_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return UserService.getUserProfile(token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const updateProfile = createAsyncThunk('user/updateProfile', async(userData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return UserService.updateProfile(userData, token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const updateProfileImage = createAsyncThunk('user/updateProfileImage', async(formData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return UserService.updateProfileImage(formData, token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const userSlice = createSlice({
    name: "user",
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
        .addCase(getUserProfile.pending, (state) => {
            state.isLoading = true
        })
        .addCase(getUserProfile.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.currentUser = action.payload
        })
        .addCase(getUserProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
        })
        .addCase(updateProfile.pending, (state) => {
            state.isLoading = true
        })
        .addCase(updateProfile.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.message = action.payload.message || ""
            state.currentUser = action.payload
        })
        .addCase(updateProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
        })
        .addCase(updateProfileImage.pending, (state) => {
            state.isLoading = true
        })
        .addCase(updateProfileImage.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.currentUser = action.payload
        })
        .addCase(updateProfileImage.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
        })
    }
    
})

export const {reset} = userSlice.actions
export default userSlice.reducer