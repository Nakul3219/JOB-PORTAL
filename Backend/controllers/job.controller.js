import { Job } from "../models/job.model.js";
//by recruier to post job
export const postJob=async(req,res)=>{
    try {
      const{title,description,requirements,salary,location,jobType,experience,position,companyId}=req.body;
     const userid=req.id;
    if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false
            })
     };
     const job=await Job.create({
        title,
        description,
        requirements:requirements.split(","),
        salary:Number(salary),
        location,
        jobType,
        experienceLevel:experience,
        position,
        company:companyId,
        created_by:userid
     });
     return res.status(201).json({
        message:"Job created successfully",
        job,
        success:true
     })  
    } catch (error) {
        console.log(error);
    }
}
//for student to get jobs
    export const getAllJobs=async(req,res)=>{
        try {
            const keyword=req.query.keyword||"";
           const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        };
        const jobs=await Job.find(query).populate({
            path:"company"
        }).sort({createdAt:-1});
        if(!jobs){
            return res.status(404).json({
                message:"Jobs not found",
                success:false
            })
        }
        return res.status(200).json({
            jobs,
            success:true
            })
        } catch (error) {
            console.log(error)
        }
    }
//for student
export const JobByid=async(req,res)=>{
    try {
        const id=req.params.id;
        const jobs=await Job.findById(id).populate({
            path:"applications"
        });
         if(!jobs){
            return res.status(404).json({
                message:"Jobs not found",
                success:false
            })
        }
        return res.status(200).json({
            jobs,
            success:true
            })
    } catch (error) {
        console.log(error);
    }
}
export const getAdminJobs=async(req,res)=>{
    try {
        const admin_id=req.id;
        const jobs=await Job.find({created_by:admin_id}).populate({
            path:'company',
            createdAt:-1
        });
        if(!jobs){
            return res.status(404).json({
                message:"Jobs not found",
                success:false
            })
        }
        return res.status(200).json({
            jobs,
            success:true
        })
        
    } catch (error) {
        console.log(error);
    }
}
