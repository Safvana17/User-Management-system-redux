import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import AdminService from '../../services/AdminService'


const initialState = {
    users:[],
    currentUser: null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}

export const getUsers = createAsyncThunk('admin/getUsers', async(_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return AdminService.getUsers(token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const getUserProfile = createAsyncThunk('admin/getUserProfile', async(_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return AdminService.getUserProfile(token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const createUserProfile = createAsyncThunk('admin/createUserProfile', async(userData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token

        const response = await AdminService.createUser(userData, token)
        thunkAPI.dispatch(getUsers());
        return response
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
          console.log("THUNK ERROR:", error.response?.data);
          console.log("message:", message)
        return thunkAPI.rejectWithValue(message)
    }
})

export const updateProfile = createAsyncThunk('admin/updateProfile', async({id, userData}, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return AdminService.updateProfile({id, userData}, token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const deleteUserProfile = createAsyncThunk('admin/deleteUserProfile', async(id, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return AdminService.deleteUser(id, token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const toggleUserProfile = createAsyncThunk('admin/toggleUserProfile', async(id, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return AdminService.toggleUser(id, token)
    } catch (error) {
        const message = error.response?.data?.message || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

export const adminSlice = createSlice({
    name: "admin",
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
        .addCase(getUsers.pending, (state) => {
            state.isLoading = true
        })
        .addCase(getUsers.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.users = action.payload
        })
        .addCase(getUsers.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
            state.users = null
        })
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
            state.currentUser = null
        })
        .addCase(updateProfile.pending, (state) => {
            state.isLoading = true
        })
        .addCase(updateProfile.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;

            // Replace old user with updated user
            const updatedUser = action.payload;
            const index = state.users.findIndex(u => u._id === updatedUser._id);

            if (index !== -1) {
                state.users[index] = updatedUser; // ⬅️ THIS updates your UI instantly
            }

            state.message = "User updated successfully";
        })
        .addCase(updateProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
            state.currentUser = null
        })
        .addCase(deleteUserProfile.pending, (state) => {
            state.isLoading = true
        })
        .addCase(deleteUserProfile.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.users = state.users.filter((user) => user._id !== action.payload.id)
        })
        .addCase(deleteUserProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
        })
        .addCase(toggleUserProfile.pending, (state) => {
            state.isLoading = true
        })
        .addCase(toggleUserProfile.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true

            const updatedUser = action.payload.user

            // update users array
            const index = state.users.findIndex(u => u._id === updatedUser._id)
            if (index !== -1) {
                state.users[index] = updatedUser
            }

            state.message = action.payload.message
        })
        .addCase(toggleUserProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
        })
    }
    
})

export const {reset} = adminSlice.actions
export default adminSlice.reducer