import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import Navbar from '../shared/Navbar';
import AdminJobsTable from './AdminJobsTable';
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs';
import { setsearchJobbyText } from '@/redux/jobSlice';


const AdminJobs = () => {
    const navigate=useNavigate();
    useGetAllAdminJobs();
    const dispatch=useDispatch();
    const [input,setInput]=useState("");
    useEffect(()=>{
        dispatch(setsearchJobbyText(input));
    },[input]);
    return (
        <div>
            <Navbar />
            <div className='max-w-6xl mx-auto my-10'>
                <div className='flex items-center gap-4'>
                    <Input
                        className="w-fit"
                        placeholder="Filter by name"
                        onChange={(e)=>setInput(e.target.value)}
                    />
                    <Button onClick={()=>navigate("/admin/jobs/create")}>New Jobs</Button>
                </div>
                <AdminJobsTable/>

            </div>
        </div>
    )
}

export default AdminJobs