import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from"./routes/company.route.js";
import JobRoute from"./routes/job.route.js";
import applicationRoute from"./routes/application.route.js";
import helmet from "helmet"
import rateLimit from "express-rate-limit";
dotenv.config({});
const app=express();//8000-server,5173-frontend
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
const limiter=rateLimit({
    windowMs:15*60*1000,
    max:100,
    message:'Too many requests,please try later.'
})
app.use('/api/',limiter)
app.use(helmet());
app.use(express.json());//allows to read json from frontend
app.use(express.urlencoded({extended:true}))//
app.use(cookieParser());//helps to read cookies


const PORT=process.env.PORT||3000;
app.use("/api/v1/user",userRoute);
app.use("/api/v1/company",companyRoute);
app.use("/api/v1/job",JobRoute);
app.use("/api/v1/application",applicationRoute);
app.listen(PORT,'localhost',()=>{//run this after server started
    connectDB();
    console.log(`Server running at port ${PORT}`);
});