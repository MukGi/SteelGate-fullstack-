import mongoose from "mongoose"
import passwordModel from "../model/user.model.js"

const collection = mongoose.connection.collection('users')

export const getAllPasswords = async (req,res)=>{
    try {
        const allPasswords =  await collection.find({})
        res.status(200).json({success: true, data: allPasswords})
    } catch (e) {
        res.status(500).json(`Error Occureed: ${e}`)
    }
}

export const addPassword = async (req,res)=>{
    try {
        const password = req.body
        const newPass = await passwordModel.create(password)
        res.status(200).json({success: true, data: newPass})
    } catch (e) {
        res.status(500).json({error:`${e}`})
    }
}