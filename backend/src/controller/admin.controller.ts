import User from "../models/user.model";
import { Request,Response } from "express";

export const updateRoleAndStatus = async(req:Request,res:Response)=>{
    console.log("✅ Route hit")
  console.log("Params:", req.params)
  console.log("Body:", req.body)
  console.log("User:", req.user) 
    try {

        const {userId} = req.params
        const {role,status} = req.body

        console.log("Looking for userId:", userId)
        
        const user = await User.findById(userId)

        console.log("Found user:", user)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }

        if(role){
            user.role = role
        }

        if(status){
            user.status = status
        }

        await user.save()

        res.status(200).json({message:"user updates successfully",
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                status:user.status
            }
        })
        
    } catch (error:unknown) {
        if(error instanceof Error){
            res.status(500).json({message:error.message})
        }else{
            res.status(500).json({message:"can't update roles and status due to server error"})
        }
        
    }
}