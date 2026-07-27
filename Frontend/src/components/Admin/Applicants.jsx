import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import { useParams } from 'react-router-dom';
import { APPLICATION_API_ENDPOINT } from '@/utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import axios from 'axios';

const Applicants = () => {
    const params=useParams();
    const dispatch=useDispatch();
    const {applicants}=useSelector(store=>store.application);
    useEffect(()=>{
        const fetchallApplicants=async()=>{
            try {
                const res=await axios.get(`${APPLICATION_API_ENDPOINT}/${params.id}/applicants`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setAllApplicants(res.data.job));
                }

            } catch (error) {
                console.log(error);
            }
        }
        fetchallApplicants();
    },[params.id])

  return (
    <div>
        <Navbar/>
        <div className='max w-7xl mx-auto'>
            <h1>Applicants {applicants?.applications?.length}</h1>
            <ApplicantsTable/>
             
        </div>
    </div>
  )
}

export default Applicants