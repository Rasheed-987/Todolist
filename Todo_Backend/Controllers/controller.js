import mongoose from 'mongoose'
import User from '../Model/SignupModel.js'
import axios from 'axios';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


//Jwt Token base Authorization
export const signup= async (req,res)=>{
    try{
        const { email, password } = req.body;
         const  existingUser= await User.findOne({email})
    
            if(existingUser){

               return res.status(201).json({message:"email is already registered"})
            }
            
            const newUser= new User({email,password})
            await newUser.save()
           return  res.status(201).json({ message: "User successfully added" });
            
        }
        catch(err){
            console.log("err",err)
           return  res.status(500).json({message:"not registered"})
        }
    }

export const signin= async (req,res)=>{
   
   const {email,password}=req.body;
   const user= await User.findOne({email})
   if(!user){
   
      res.status(2001)
   }
   console.log(user);
const userId= await bcrypt.compare(password,user.password)
   console.log(userId)
   res.send("User authenticated")
   const payload = {
      email: user.email,
      userId: user._id
   };
   const token=jwt.sign(payload,process.env.SECRET_KEY,)
   console.log(token)
}

