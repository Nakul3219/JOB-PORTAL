import { setsinglecompany } from '@/redux/companySlice';
import { COMPANY_API_ENDPOINT, JOB_API_ENDPOINT } from '@/utils/constant';
import axios from 'axios';
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';

const usegetCompanybyId= (companyid) => {
      const dispatch = useDispatch();
    useEffect(()=>{
        const fetchcompanybyid = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_ENDPOINT}/get/${companyid}`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setsinglecompany(res.data.company));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchcompanybyid();
    },[companyid,dispatch])
}


export default usegetCompanybyId;