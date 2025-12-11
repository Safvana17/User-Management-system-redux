const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')

const { protect} = require('../middleware/authMiddleware')
const { login, loadUserHome, getUserProfile, register, updateProfile, updateProfileImage } = require('../controllers/userController')


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({
    storage: storage,
    limits: {fileSize: 5000000},
    fileFilter: (req, file, cb) => {
        checkFileType(file, cb)
    }
})

function checkFileType(file, cb){
    const fileType = /jpeg|jpg|png|gif/

    const extname = fileType.test(path.extname(file.originalname).toLowerCase())

    const mimetype = fileType.test(file.mimetype)

    if(extname && mimetype){
        return cb(null, true)
    }else{
        cb('Error: Images only')
    }

}


router.post('/login', login)
router.post('/register', register)
router.get('/', protect, loadUserHome)
router.get('/profile', protect, getUserProfile)
router.post('/updateprofile', protect, updateProfile)
router.post('/updateprofileimage', protect, upload.single("image"), updateProfileImage)

module.exports = router