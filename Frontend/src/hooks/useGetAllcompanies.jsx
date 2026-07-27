import { setcompanies, setsinglecompany } from '@/redux/companySlice';
import { COMPANY_API_ENDPOINT, JOB_API_ENDPOINT } from '@/utils/constant';
import axios from 'axios';
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';

const useGetAllcompanies= () => {
      const dispatch = useDispatch();
    useEffect(()=>{
        const fetchcompanies = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_ENDPOINT}/get`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setcompanies(res.data.companies));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchcompanies();
    },[])
}


export default useGetAllcompanies;