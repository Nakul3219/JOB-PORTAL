import { createSlice } from "@reduxjs/toolkit";

const companySlice=createSlice(
    {
        name:"company",
        initialState:{
            singlecompany:null,
            companies:[],
            searchCompanybyText:""
        },
        reducers:{
            setsinglecompany:(state,action)=>{
                state.singlecompany=action.payload;
            },
            setcompanies:(state,action)=>{
                state.companies=action.payload
            },
            setsearchCompanybyText:(state,action)=>{
                state.searchCompanybyText=action.payload
            }
        }
    }
);
export const {setsinglecompany,setcompanies,setsearchCompanybyText}=companySlice.actions
export default companySlice.reducer;