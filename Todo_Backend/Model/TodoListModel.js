import mongoose from "mongoose"

const Workschema= new mongoose.Schema({

    _id: { type: mongoose.Schema.Types.ObjectId,  auto:true},
type:{type:String,enum: ['OfficeWork', 'HomeWork', 'Other'], // allowed options
    required: true},
description:{type:String},
Completed:{
    type:Boolean
}})


const MainSchema= new mongoose.Schema({
user:{type:mongoose.Schema.Types.ObjectId,ref: "User"},
title:[Workschema]
})
 export const todoModel=mongoose.model('TodoSchema',MainSchema)
