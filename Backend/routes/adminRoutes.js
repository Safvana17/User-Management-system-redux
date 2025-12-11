const express = require('express')
const router = express.Router()

const {admin, protect} = require('../middleware/authMiddleware')
const { addUser, getUsers, updateUser, deleteUser, blockUser } = require('../controllers/adminController')

router.get('/users', protect, admin, getUsers)
router.post('/createuser', protect, admin, addUser )
router.put('/updateprofile/:id', protect, admin, updateUser)
router.delete('/delete/:id', protect, admin, deleteUser)
router.patch('/toggle/:id', protect, admin, blockUser)

module.exports = router