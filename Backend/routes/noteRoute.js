const express=require('express')
const router = express.Router()
const {getNotes,createNotes,getbyId,updateNote,deleteNote}=require('../controllers/noteController')
const { protect } = require('../middleware/authMiddleware')

// Route to get notes for the authenticated user
// This route is protected by the 'protect' middleware

router.get('/getNotes',protect,getNotes);
router.post('/createNotes', protect, createNotes);
router.get('/:id',  getbyId); // Assuming you have a getbyId function in your controller
router.put('/:id', protect, updateNote); // Assuming you have an updateNote function in your controller
router.delete('/:id', protect, deleteNote); // Assuming you have a deleteNote function in your controller
module.exports = router;