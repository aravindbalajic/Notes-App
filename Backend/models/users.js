var mongoose = require('mongoose')  
var bcrypt = require('bcryptjs'); //for hashing the password
var userSchema = mongoose.Schema({  //defines Structure of the collecton or table
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
    
},{
    timestamps:true //to get the time of creation and updation
})
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        next(); 
    }
    const salt= await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password); 
}
var Users= mongoose.model("Users",userSchema) //using model we could get input for the record
module.exports = Users;