import User from "../models/userModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";

const createUser = asyncHandler(async(req,res)=>{
    const { userName,email,password}=req.body;
    if(!userName || !email || !password){
        throw new Error("Please fill all the fields");
    }
    const userExist= await User.find({email})
    if(userExist.length > 0) res.status(400).send('User already exist');

    const newUser = new User({userName,email,password});
    try{
        await newUser.save();
        res.status(201).json(newUser);
    }catch(error){
        res.status(400).json({message: error.message});
    }
})

export {createUser};