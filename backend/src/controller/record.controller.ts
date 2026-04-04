import { Request,Response } from "express";
import Record from "../models/record.model";
import User from "../models/user.model"

export const createRecord = async(req:Request,res:Response)=>{
    console.log("Body received:", req.body) 
    console.log("User received:", req.user)

    const {amount,type,category,date,note} = req.body


    try {

        if(!amount || !type || !category || !date){
            return res.status(400).json({message:"all field is required"})
        }

        if(!["income","expense"].includes(type)){
            return res.status(400).json({message:"type must be either income or expense"})
        }

        const userId = req.user?._id;

if (!userId) {
  res.status(401).json({ message: "Unauthorized" });
  return;
}

        const newRecord = await Record.create({
            amount,
            type,
            category,
            date,
            note,
            user:userId
        })

        res.status(201).json(newRecord)
        
    } catch (error:unknown) {
        if(error instanceof Error){
            res.status(500).json({message:error.message})
        }else{
            res.status(500).json({message:"unable to create record due to serer error"})
        }
        
    }
}



export const getRecordsAll = async(req:Request,res:Response)=>{
    try {

        const userId = req.user?._id

        if(!userId){
            return res.status(401).json({message:"unauthorize"})
        }

        const result = await Record.find({user:userId})
        res.status(200).json(result)
    } catch (error:unknown) {
        if(error instanceof Error){
            res.status(500).json({message:error.message})
        }else{
            res.status(500).json({message:"server cant load the records"})
        }
        
    }
} 


export const getRecordsUsingFilters = async(req:Request,res:Response)=>{
    //req.quuery helps to get data from url query parameters api/records?type=income&catergory=...
    const {type,category,userId} = req.query

    //using dyanamic query binding for filters
    //creating empty filter since we dont know which filter will be applied by admin and analyst
    let filter : any = {}

    //here admin and analyst can view the records of specific viewers
    if(req.user?.role ==="admin" || req.user?.role === "analyst"){
        filter.user = userId
    }

    if(type){
        filter.type = type
    }

    if(category){
        filter.category = category

    }

    const result = await Record.find(filter)
    res.status(200).json(result)
}

export const deleteUser = async(req:Request, res:Response)=>{
    const {id} = req.params
    const {deleteRecords, deleteAccount} = req.query 
    // 

    try {
        const user = await User.findById(id)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }

        // delete only records
        if(deleteRecords === "true"){
            await Record.deleteMany({ user: id })
        }

        // delete only account
        if(deleteAccount === "true"){
            await User.findByIdAndDelete(id)
        }

        res.status(200).json({
            message:"operation completed successfully",
            deletedRecords: deleteRecords === "true",
            deletedAccount: deleteAccount === "true"
        })

    } catch (error:unknown) {
        if(error instanceof Error){
            res.status(500).json({message: error.message})
        }else{
            res.status(500).json({message:"server error, could not complete operation"})
        }
    }
}

export const updateRecord = async (req: Request, res: Response) => {
  try {
    const { amount, type, category, date, note } = req.body;
    const role = req.user?.role

    // block viewer from updating any record
    if(role === "viewer"){
      return res.status(403).json({ message: "Access denied. Viewers cannot update records" })
    }

    const record = await Record.findOne({ _id: req.params.id })

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    if (amount)   record.amount   = amount;
    if (type)     record.type     = type;
    if (category) record.category = category;
    if (date)     record.date     = date;
    if (note)     record.note     = note;

    await record.save();
    res.status(200).json({ message: "Record updated", record });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update record";
    res.status(500).json({ message });
  }
};