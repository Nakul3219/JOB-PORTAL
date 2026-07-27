import { createSlice } from "@reduxjs/toolkit";

const jobSlice=createSlice({
    name:"job",
    initialState:{
        allJobs:[],
        allAdminJobs:[],
        singlejob:null,
        searchJobByText:""
    },
    reducers:{
        setAllJobs:(state,action)=>{
            state.allJobs=action.payload
        },
        setsinglejob:(state,action)=>{
            state.singlejob=action.payload
        },
        setAllAdminJobs:(state,action)=>{
            state.allAdminJobs=action.payload
        },
        setsearchJobbyText:(state,action)=>{
            state.searchJobByText=action.payload
        }
    }
});
export const {setAllJobs,setsinglejob,setAllAdminJobs,setsearchJobbyText}=jobSlice.actions
export default jobSlice.reducer