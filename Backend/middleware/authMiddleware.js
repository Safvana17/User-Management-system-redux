const jwt = require('jsonwebtoken')
const User = require('../models/userModel')
const asyncHandler = require('express-async-handler')

const protect = asyncHandler(async(req, res, next) => {
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        token = req.headers.authorization.split(" ")[1]
    }

    if(!token && req.cookies?.token){
        token = req.cookies.token
    }

    if(!token){
        res.status(401)
        throw new Error('Not autherized, no token')
    }

    try {
        let decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = await User.findById(decode.id).select("-password")
        next()
    } catch (error) {
        console.log(error)
        res.status(401)
        throw new Error('Not authorized, token failed')
    }
})

const admin = asyncHandler(async(req, res, next) => {
    if(req.user && req.user.isAdmin){
        next()
    }else{
        res.status(403)
        throw new Error('Not authorized as admin')
    }
})

module.exports = { protect, admin}