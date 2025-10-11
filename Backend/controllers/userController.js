const express=require('express');
const Users=require('../models/users');
const generateToken = require('../middleware/generateToken'); // Import the generateToken function

const signup=async(req ,res)=>{
    const {firstName,lastName,email,password}=req.body;
    try{
        const existingUser = await Users.findOne({email:email});
        if(existingUser){
            return res.status(400).send("User already present");
        }
        else{
            const newUser =new Users({
                firstName,
                lastName,
                email,
                password,
            
            });
            await newUser.save();
            console.log("User added successfully");
            console.log(newUser);
            const token = generateToken(newUser._id); // Generate token after saving the user
            res.status(200).send("User Added Successfully");
            res.json({islogedin:true,email,password,token});
            // res.json({islogedin:true});
        }
    }
    catch(err){
        console.error("Error during signup:", err);
        res.status(500).send("Error Adding User");
    }
    
}

const signin=async(req ,res)=>{
    const {email,password}=req.body;
    try{
        const existingUser = await Users.findOne({email:email});
        if(!existingUser){
            return res.status(400).send("User not found");
        }
        const isMatch = await existingUser.matchPassword(password);
        //if(existingUser.password===password){
        if(isMatch){
            res.json({islogedin:true,email,password,token:generateToken(existingUser._id),id:existingUser._id}); // Generate token on successful signin
            console.log("Loggin Successful")
            
        }
        else{
            res.send("Invalid access");
        }
    }
    catch(err){
        console.error("Error during signin:", err);
        res.status(500).send("Invalid User");
    }
}

const getusers=async(req,res)=>{
    const users = await Users.find().sort({ email: -1 });
    // console.log(users);
    res.send(users);
}

const deleteuser=async (req,res)=>{
    const {email}=req.body;
    try{
        const existingUser = await Users.findOne({email:email});
        if(existingUser){
            await Users.deleteOne({ email:email });
            console.log("Deletion Performed");
            res.send("User Deleted");

        }
        else{
            console.log("User not found");
            res.send("User Invaid");
        }

    }
    catch(e){
        console.error("Error during signin:", err);
    }
}

const updateUser=async(req,res)=>{
    const user=await Users.findById(req.user._id);
    try{
        if(user){
            user.firstName=req.body.firstName || user.firstName;
            user.lastName=req.body.lastName || user.lastName;
            user.email=req.body.email || user.email;
            /*user.password=req.body.password || user.password;*/
            const updatedUser=await user.save();
            res.json({
                _id:updatedUser._id,
                firstName:updatedUser.firstName,
                lastName:updatedUser.lastName,
                email:updatedUser.email,
                token:generateToken(updatedUser._id),
            });
        }
        else{
            res.status(404);
            throw new Error("User not found");
        }
    }
    catch(err){
        console.error("Error during updating user:", err);
    }
}



module.exports={signup,signin,getusers,deleteuser,updateUser};