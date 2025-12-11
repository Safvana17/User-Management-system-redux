const User = require('../models/userModel')
const asyncHandler = require('express-async-handler')

const getUsers = asyncHandler(async(req, res) => {
    const users = await User.find({isAdmin: false})
    res.json(users)
})

const addUser = asyncHandler(async(req, res) => {
    const {name, email, password, isAdmin} = req.body
    console.log("REQ BODY:", req.body);


    if(!name || !email || !password){
        res.status(400)
        throw new Error('All fields are required')
    }

    const exists = await User.findOne({email})
    console.log("FOUND USER IN DB:", exists);
    if(exists) {
        console.log("user already exists")
        res.status(400);
        throw new Error("User Already exists!")
    }
        const newUser = await User.create({
            name, 
            email,
            password,
            isAdmin: isAdmin || false,
            isBlocked: false
        })

        if(newUser){
            res.status(201)
            .json({
                message: 'New user created',
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                isAdmin: newUser.isAdmin,
                isBlocked: newUser.isBlocked
            })
        }
    
})

    const updateUser = asyncHandler(async(req, res) => {

        
        const user = await User.findById(req.params.id)

        if(user){
            user.name = req.body.name || user.name
            user.email = req.body.email || user.email
            user.isAdmin = req.body.isAdmin === undefined ? user.isAdmin : req.body.isAdmin
            user.isBlocked = req.body.isBlocked === undefined ? user.isBlocked : req.body.isBlocked

            if(req.body.password){
                user.password = req.body.password
            }

            const updatedUser = await user.save()

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                isAdmin: updatedUser.isAdmin,
                isBlocked: updatedUser.isBlocked
            })
        }else{
            res.status(404)
            throw new Error('User not found')
        }
    })

    const deleteUser = asyncHandler(async(req, res)=> {
        console.log("DELETE USER ID:", req.params.id);
        const user = await User.findById(req.params.id)

        if(!user){
            res.status(404)
            throw new Error('User not found')
        }else{
            await user.deleteOne()
            res.json({
                message: 'User deleted successfully',
                id: req.params.id
            })
        }
    })

    const blockUser = asyncHandler(async(req, res) => {
        const user = await User.findById(req.params.id)
        if(!user) {
            res.status(404)
            throw new Error('User not found')
        }else{
            user.isBlocked = !user.isBlocked
            await user.save()

            res.json({
                message: user.isBlocked ? "User blocked" : "User unblocked",
                user: {
                    _id: user._id,
                    name: user.name,
                    email:user.email,
                    isAdmin: user.isAdmin,
                    isBlocked: user.isBlocked
                }
            })
        }
    })

module.exports = {
    addUser,
    updateUser,
    getUsers,
    deleteUser,
    blockUser
}