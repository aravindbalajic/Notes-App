const mongoose= require('mongoose');

const noteSchema = mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
}, {
    timestamps: true // to get the time of creation and updation
}); 

const Note = mongoose.model("Note", noteSchema); // using model we could get input for the record
module.exports = Note;