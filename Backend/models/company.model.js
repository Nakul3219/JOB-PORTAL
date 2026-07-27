import mongoose,{Mongoose}from "mongoose";
const companySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    description:{
        type:String,
    },
    website:{
        type:String,
    },
    logo:{
        type:String,//URL for the company logo
    },
    location:{
        type:String,
    },
    userId:{//user who created this company
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
},{timestamps:true})
export const Company=mongoose.model("Company",companySchema);