import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { Input } from '../ui/input'
import { useNavigate } from 'react-router-dom'
import useGetAllcompanies from '@/hooks/useGetAllcompanies'
import { setsearchCompanybyText } from '@/redux/companySlice'
import { useDispatch } from 'react-redux'

const Companies = () => {
    useGetAllcompanies();
    const navigate=useNavigate();
    const dispatch=useDispatch();
    const [input,setInput]=useState("");
    useEffect(()=>{
        dispatch(setsearchCompanybyText(input));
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
                    <Button onClick={()=>navigate("/admin/companies/create")}>New Company</Button>
                </div>
                <CompaniesTable/>

            </div>
        </div>
    )
}

export default Companies