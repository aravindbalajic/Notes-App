const express=require('express')
const router = express.Router()
const {signup,signin,getusers,deleteuser, updateUser}=require('../controllers/userController')
const { protect } = require('../middleware/authMiddleware')

router.post('/create',signup);
router.post('/signin',signin);
router.get('/getusers',getusers);
router.post('/delete',deleteuser);
router.post('/profile',protect,updateUser);

module.exports = router;