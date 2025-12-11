const asyncHandler = require('express-async-handler')
const User = require('../models/userModel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    })
}


const register = asyncHandler (async(req, res) => {
    const {name, email, password } = req.body

    if(!name || !email || !password){
        res.status(400)
        throw new Error('Please add all the fields.')
    }

    const userExists = await User.findOne({email})
    if(userExists){
        res.status(400)
        throw new Error('User already exists')
    }

    const newUser = await User.create({
        name, 
        email, 
        password
    })

    if(newUser) {
        res.status(201)
        .json({
            message: 'New user created',
            _id: newUser._id,
            name:  newUser.name,
            email: newUser.email,
            isAdmin: newUser.isAdmin,
            isBlocked: newUser.isBlocked,
            token: generateToken(newUser._id)      
        })
    }else{
        res.status(400)
        throw new Error('Invalid user data')
    }
})

const login = asyncHandler(async(req, res) => {
    const { email, password } = req.body

    const user = await User.findOne({email})
    if(!user){
        res.status(400)
        throw new Error('User not found')
    }
    if(user.isBlocked){
        res.status(400).json({message: 'User has been blocked by admin'})
        // throw new Error('User is blocked by admin')
    }
    const passwordMatch = await bcrypt.compare(password, user.password)
    if(passwordMatch){
        res.status(200)
        .json({
            message: 'User logged in',
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            isBlocked: user.isBlocked,
            profileImage: user.profileImage,
            token: generateToken(user._id)
        })
    }else{
        res.status(401)
        throw new Error('Invalid email or password')
    }
})
const loadUserHome = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)

    if(user) {
        res.status(200)
        .json({
            message: "User home loaded successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                isBlocked: user.isBlocked,
                profileImage: user.profileImage
            }
        })
    }else{
        res.status(404)
        throw new Error('User not found')
    }
})

const getUserProfile = asyncHandler(async(req, res) => {
    const user = await User.findById(req.user._id)

    if(user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            isBlocked: user.isBlocked,
            profileImage: user.profileImage
        })
    }else{
        res.status(404)
        throw new Error('User not found')
    }
})

const updateProfile = asyncHandler(async(req, res) => {
    const user = await User.findById(req.user._id)

    if(!user){
        res.status(404)
        throw new Error('User not found')
    }

    const {name, email, password } = req.body
    if(!name || !email ){
        res.status(400)
        throw new Error('Name and email are required')
    }

    user.name = name || user.name
    user.email = email || user.email
    if(password){
       user.password = password
    }

    const updatedUser = await user.save()

    res.status(200).json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        isAdmin: updatedUser.isAdmin,
        isBlocked: updatedUser.isBlocked,
        profileImage: updatedUser.profileImage,
        token: generateToken(updatedUser._id)
    })
})

const updateProfileImage = asyncHandler(async(req, res) => {
    const user = await User.findById(req.user._id)
    if(user){
        if(req.file){
            user.profileImage = `uploads/${req.file.filename}`

            const updatedUser = await user.save()

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                isAdmin: updatedUser.isAdmin,
                isBlocked: updatedUser.isBlocked,
                profileImage: updatedUser.profileImage,
                token: generateToken(updatedUser._id)
            })
        }else{
            res.status(400)
            throw new Error('No image file is provided')
        }
    }else{
        res.status(404)
        throw new Error('User not found')
    }
})

module.exports = {
    register,
    login,
    loadUserHome,
    getUserProfile,
    updateProfile,
    updateProfileImage
}